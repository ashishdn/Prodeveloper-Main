import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import FaqAccordion from "@/components/home/faq/FaqAccordion";
import FaqHelpCard from "@/components/home/faq/FaqHelpCard";
import InsightBlocks from "@/components/insights/InsightBlocks";
import InsightBody from "@/components/insights/InsightBody";
import InsightCardView, { CategoryChip } from "@/components/insights/InsightCardView";
import InsightText, { plainInsightText } from "@/components/insights/InsightText";
import InsightToc from "@/components/insights/InsightToc";
import ResponsiveImage from "@/components/insights/ResponsiveImage";
import ServiceDetailSkeleton from "@/components/services/ServiceDetailSkeleton";
import { formatDate, sizedImage, type Insight, type InsightCard } from "@/lib/exprovia-content";
import { findInsight, findInsights } from "@/lib/exprovia-api";

type InsightPageProps = {
  params: Promise<{ slug: string }>;
};

const seoTitle = (insight: Insight) =>
  insight.seo.title.replace(/\s*[|–-]\s*Exprovia\s*$/i, "") || insight.title;

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = await findInsight(slug);
  if (!insight) return { title: "Article not found" };
  const description = insight.seo.description || insight.summary;
  return {
    title: seoTitle(insight),
    description,
    keywords: insight.seo.keywords,
    alternates: { canonical: `/insights/${slug}/` },
    openGraph: {
      type: "article",
      title: seoTitle(insight),
      description,
      publishedTime: insight.date || undefined,
      images: insight.image ? [{ url: sizedImage(insight.image.src, 1200), alt: insight.image.alt }] : undefined,
    },
  };
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

/** Article, FAQ and breadcrumb data for search engines. */
function StructuredData({ insight }: { insight: Insight }) {
  const url = `/insights/${insight.slug}/`;
  const data: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: insight.title,
      description: insight.seo.description || insight.summary,
      ...(insight.image ? { image: sizedImage(insight.image.src, 1200) } : {}),
      ...(insight.date ? { datePublished: insight.date } : {}),
      ...(insight.author ? { author: { "@type": "Organization", name: insight.author.name } } : {}),
      mainEntityOfPage: url,
      ...(insight.seo.keywords.length ? { keywords: insight.seo.keywords.join(", ") } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "/" },
        { "@type": "ListItem", position: 2, name: "Insights", item: "/insights/" },
        { "@type": "ListItem", position: 3, name: insight.title, item: url },
      ],
    },
  ];
  if (insight.faqs.length) {
    data.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: insight.faqs.map((faq) => ({
        "@type": "Question",
        name: plainInsightText(faq.question),
        acceptedAnswer: { "@type": "Answer", text: plainInsightText(faq.answer) },
      })),
    });
  }
  return (
    <script
      type="application/ld+json"
      // "<" is escaped, so text from the API cannot close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function Hero({ insight }: { insight: Insight }) {
  const author = insight.author;
  return (
    <section className="hero-bg pd-svd-hero pd-ins-hero">
      <div className="pd-svd-hero__glow" aria-hidden="true" />
      <div className="pd-svd-hero__inner pd-ins-hero__inner">
        <div className="pd-svd-hero__copy">
          <nav aria-label="Breadcrumb" className="pd-svd-crumbs pd-ins-crumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/insights/">Insights</Link>
              </li>
              <li aria-current="page">
                <span>{insight.title}</span>
              </li>
            </ol>
          </nav>
          <CategoryChip insight={insight} className="pd-ins-chip--hero" />
          <h1 className="pd-svd-hero__title pd-ins-hero__title">{insight.title}</h1>
          {insight.summary && <p className="pd-svd-hero__intro pd-ins-hero__intro">{insight.summary}</p>}

          <div className="pd-ins-byline">
            {author && (
              <span className="pd-ins-byline__author">
                <span className="pd-ins-byline__avatar" aria-hidden="true">
                  {author.avatarUrl ? (
                    // Author photos come from the API's image host.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={author.avatarUrl} alt="" width={44} height={44} />
                  ) : (
                    author.name.charAt(0).toUpperCase()
                  )}
                </span>
                <span className="pd-ins-byline__who">
                  <strong>{author.name}</strong>
                  {author.role && <span>{author.role}</span>}
                </span>
              </span>
            )}
            {insight.date && (
              <span className="pd-ins-byline__item">
                <Icon>
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </Icon>
                <time dateTime={insight.date}>{formatDate(insight.date)}</time>
              </span>
            )}
            {insight.readMinutes && (
              <span className="pd-ins-byline__item">
                <Icon>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </Icon>
                {insight.readMinutes} min read
              </span>
            )}
          </div>
        </div>

        {insight.image && (
          <figure className="pd-ins-hero__media">
            <ResponsiveImage
              src={insight.image.src}
              alt={insight.image.alt}
              sizes="(min-width: 1024px) 560px, 100vw"
              width={1152}
              height={864}
              eager
            />
          </figure>
        )}
      </div>
    </section>
  );
}

function Takeaways({ items }: { items: string[] }) {
  return (
    <section className="pd-ins-takeaways" aria-labelledby="key-takeaways">
      <h2 id="key-takeaways" className="pd-ins-takeaways__title">
        <Icon>
          <path d="M20 6 9 17l-5-5" />
        </Icon>
        Key takeaways
      </h2>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <InsightText text={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Article({ insight }: { insight: Insight }) {
  const toc = insight.blocks.flatMap((block) =>
    block.type === "heading" && block.level === 2 ? [{ id: block.id, text: plainInsightText(block.text) }] : [],
  );
  const hasToc = toc.length > 1;

  return (
    <section className="pd-surface pd-surface--white pd-ins-article">
      <div className={`pd-ins-layout${hasToc ? "" : " pd-ins-layout--single"}`}>
        <article id="article" className="pd-ins-main">
          {hasToc && (
            <details className="pd-ins-toc-mobile">
              <summary>
                On this page
                <span>{toc.length} sections</span>
              </summary>
              <ol>
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.text}</a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          {insight.takeaways.length > 0 && <Takeaways items={insight.takeaways} />}

          {insight.blocks.length > 0 ? (
            <InsightBlocks blocks={insight.blocks} />
          ) : insight.html ? (
            <InsightBody body={insight.html} />
          ) : (
            <p className="pd-sol-empty__text">This article has no content yet.</p>
          )}

          <footer className="pd-ins-foot">
            {insight.seo.keywords.length > 0 && (
              <div className="pd-ins-foot__topics">
                <p className="pd-ins-foot__label">Topics</p>
                <ul className="pd-sp-chips">
                  {insight.seo.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>
              </div>
            )}
            <Link href="/insights/" className="pd-ins-back">
              <Icon>
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </Icon>
              All insights
            </Link>
          </footer>
        </article>

        {hasToc && (
          <aside className="pd-ins-aside">
            <div className="pd-ins-aside__sticky">
              <InsightToc items={toc} articleId="article" />
              <div className="pd-ins-cta">
                <p className="pd-ins-cta__title">Planning something similar?</p>
                <p className="pd-ins-cta__text">
                  Tell me what you are building and I&apos;ll help you plan the right approach.
                </p>
                <Link href="/#contact" className="pd-btn pd-btn--sm">
                  <span>Start a project</span>
                  <ButtonIcon />
                </Link>
              </div>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}

function ArticleFaq({ insight }: { insight: Insight }) {
  return (
    <section id="article-faq" className="pd-surface pd-surface--soft pd-faq px-6 py-20 md:py-28 lg:py-32">
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-faq__layout">
          <div className="pd-faq__aside">
            <div data-reveal>
              <SectionHeading
                align="left"
                eyebrow="FAQ"
                title="Questions about"
                accent="this topic"
                description="Short answers to what readers ask most about this article."
              />
            </div>
            <FaqHelpCard className="max-lg:hidden" revealIndex={1} more={{ href: "/insights/", label: "All insights" }} />
          </div>
          <FaqAccordion
            items={insight.faqs.map((faq, index) => ({
              id: `article-faq-${index}`,
              question: plainInsightText(faq.question),
              answer: plainInsightText(faq.answer),
            }))}
          />
          <FaqHelpCard className="lg:hidden" more={{ href: "/insights/", label: "All insights" }} />
        </div>
      </div>
    </section>
  );
}

function KeepReading({ items }: { items: InsightCard[] }) {
  return (
    <section className="pd-surface pd-surface--white pd-sp-section">
      <div className="pd-sp-wrap">
        <div className="pd-ins-related__head" data-reveal>
          <SectionHeading align="left" eyebrow="Keep reading" title="Related" accent="articles" />
          <Link href="/insights/" className="pd-btn pd-btn--dark">
            <span>All insights</span>
            <ButtonIcon />
          </Link>
        </div>
        <SpotlightArea className="pd-ins-grid">
          {items.map((item) => (
            <InsightCardView key={item.slug} insight={item} />
          ))}
        </SpotlightArea>
      </div>
    </section>
  );
}

/** The API's related articles, topped up with the newest from the same topic. */
function relatedCards(insight: Insight, all: InsightCard[] | null) {
  if (!all) return [];
  const bySlug = new Map(all.map((card) => [card.slug, card]));
  const picked = insight.related
    .map((slug) => bySlug.get(slug))
    .filter((card): card is InsightCard => Boolean(card) && card?.slug !== insight.slug);
  for (const card of all) {
    if (picked.length >= 3) break;
    if (card.slug !== insight.slug && card.category === insight.category && !picked.includes(card)) picked.push(card);
  }
  return picked.slice(0, 3);
}

// One article from the Exprovia API:
// Hero (dark) > article + contents (white) > FAQ (soft) > related (white).
// Styles: src/styles/sections/insights.css
async function InsightArticle({ params }: InsightPageProps) {
  const { slug } = await params;
  const [insight, all] = await Promise.all([findInsight(slug), findInsights()]);
  if (!insight) notFound();
  const related = relatedCards(insight, all);

  return (
    <>
      <StructuredData insight={insight} />
      <Hero insight={insight} />
      <Article insight={insight} />
      {insight.faqs.length > 0 && <ArticleFaq insight={insight} />}
      {related.length > 0 && <KeepReading items={related} />}
    </>
  );
}

export default function InsightPage({ params }: InsightPageProps) {
  return (
    <Suspense fallback={<ServiceDetailSkeleton />}>
      <InsightArticle params={params} />
    </Suspense>
  );
}

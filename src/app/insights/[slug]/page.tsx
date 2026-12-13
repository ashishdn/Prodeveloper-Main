import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import InsightBody from "@/components/insights/InsightBody";
import ServiceDetailSkeleton from "@/components/services/ServiceDetailSkeleton";
import { formatDate } from "@/lib/exprovia-content";
import { findInsight } from "@/lib/exprovia-api";

type InsightPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const insight = await findInsight(slug);
  if (!insight) return { title: "Article not found" };
  return {
    title: insight.seo.title.replace(/\s*[|–-]\s*Exprovia\s*$/i, "") || insight.title,
    description: insight.seo.description || insight.summary,
    alternates: { canonical: `/insights/${slug}/` },
  };
}

// One article from the Exprovia API: Hero (dark) > article (white)
// > Contact (dark). Styles: src/styles/sections/solutions.css.
async function InsightArticle({ params }: InsightPageProps) {
  const { slug } = await params;
  const insight = await findInsight(slug);
  if (!insight) notFound();
  const meta = [insight.date && formatDate(insight.date), insight.readingTime, insight.author].filter(Boolean);

  return (
    <>
      <section className="hero-bg pd-svd-hero pd-insight-hero">
        <div className="pd-svd-hero__glow" aria-hidden="true" />
        <div className="pd-insight-hero__inner">
          <nav aria-label="Breadcrumb" className="pd-svd-crumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/insights/">Insights</Link>
              </li>
              <li aria-current="page">{insight.title}</li>
            </ol>
          </nav>
          {insight.category && (
            <span className="pd-eyebrow pd-svd-hero__eyebrow">
              <span className="pd-eyebrow__dot" aria-hidden="true" />
              {insight.category}
            </span>
          )}
          <h1 className="pd-svd-hero__title pd-insight-hero__title">{insight.title}</h1>
          {insight.summary && <p className="pd-svd-hero__intro">{insight.summary}</p>}
          {meta.length > 0 && (
            <p className="pd-insight-hero__meta">
              {meta.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </p>
          )}
        </div>
      </section>

      <article className="pd-surface pd-surface--white pd-sp-section">
        <div className="pd-insight">
          {insight.imageUrl && (
            // Article images can come from any host the API uses.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={insight.imageUrl} alt="" className="pd-insight__cover" />
          )}
          {insight.body ? (
            <InsightBody body={insight.body} />
          ) : (
            <p className="pd-sol-empty__text">This article has no content yet.</p>
          )}
          {insight.tags.length > 0 && (
            <ul className="pd-sp-chips pd-insight__tags" aria-label="Tags">
              {insight.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
          <Link href="/insights/" className="pd-btn pd-btn--dark pd-insight__back">
            <span>All insights</span>
          </Link>
        </div>
      </article>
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

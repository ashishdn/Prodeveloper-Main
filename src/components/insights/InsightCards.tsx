import type { CSSProperties } from "react";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SpotlightArea } from "@/components/Spotlight";
import { ArrowIcon } from "@/components/services/page/parts";
import { formatDate, type InsightCard } from "@/lib/exprovia-content";

const reveal = (index: number) => ({ "--reveal-i": index % 3 }) as CSSProperties;

/**
 * The insights listing (white): article cards, or a short note when nothing
 * is published yet (or the list could not be loaded).
 * Styles: src/styles/sections/solutions.css (insights part).
 */
export default function InsightCards({ insights }: { insights: InsightCard[] | null }) {
  return (
    <section className="pd-surface pd-surface--white pd-sp-section">
      <div className="pd-sp-wrap">
        {insights && insights.length > 0 ? (
          <SpotlightArea className="pd-insights">
            {insights.map((insight, index) => (
              <article key={insight.slug} className="pd-sp-card pd-insight-card" data-spotlight data-reveal style={reveal(index)}>
                {insight.imageUrl && (
                  <span className="pd-insight-card__media">
                    {/* Article images can come from any host the API uses. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={insight.imageUrl} alt="" loading="lazy" decoding="async" />
                  </span>
                )}
                <div className="pd-insight-card__body">
                  {(insight.category || insight.date) && (
                    <p className="pd-insight-card__meta">
                      {insight.category && <span className="pd-insight-card__cat">{insight.category}</span>}
                      {insight.date && <time dateTime={insight.date}>{formatDate(insight.date)}</time>}
                    </p>
                  )}
                  <h2 className="pd-sp-card__title">
                    <Link href={`/insights/${insight.slug}/`} className="pd-insight-card__link">
                      {insight.title}
                    </Link>
                  </h2>
                  {insight.summary && <p className="pd-sp-card__text">{insight.summary}</p>}
                  <span className="pd-sol-card__more" aria-hidden="true">
                    Read article
                    <ArrowIcon className="size-4" />
                  </span>
                </div>
              </article>
            ))}
          </SpotlightArea>
        ) : (
          <div className="pd-sol-empty" data-reveal>
            <p className="pd-sol-empty__title">
              {insights ? "No articles published yet" : "Articles could not be loaded"}
            </p>
            <p className="pd-sol-empty__text">
              {insights
                ? "New articles will appear here as soon as they are published. Until then, the blog has guides and articles to read."
                : "Please try again in a moment. Until then, the blog has guides and articles to read."}
            </p>
            <div className="pd-sol-empty__actions">
              <Link href="/blog/" className="pd-btn pd-btn--dark">
                <span>Read the blog</span>
                <ButtonIcon />
              </Link>
              <Link href="/#contact" className="pd-btn">
                <span>Ask a question</span>
                <ButtonIcon />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

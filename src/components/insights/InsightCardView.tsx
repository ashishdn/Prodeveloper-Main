import type { CSSProperties } from "react";
import Link from "next/link";
import { formatDate, type InsightCard } from "@/lib/exprovia-content";
import ResponsiveImage from "./ResponsiveImage";

// One article card (insights list, "keep reading"). The whole card is the
// link; hover only lights its ring and spotlight.
// Styles: src/styles/sections/insights.css (.pd-ins-card).

export function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

/** Category chip with the API's accent colour as a dot. */
export function CategoryChip({ insight, className = "" }: { insight: InsightCard; className?: string }) {
  if (!insight.categoryLabel) return null;
  return (
    <span
      className={`pd-ins-chip ${className}`}
      style={insight.color ? ({ "--ins-accent": insight.color } as CSSProperties) : undefined}
    >
      {insight.categoryLabel}
    </span>
  );
}

/** Date and reading time, e.g. "8 Dec 2026 · 12 min read". */
export function InsightMeta({ insight, className = "" }: { insight: InsightCard; className?: string }) {
  if (!insight.date && !insight.readMinutes) return null;
  return (
    <p className={`pd-ins-meta ${className}`}>
      {insight.date && <time dateTime={insight.date}>{formatDate(insight.date)}</time>}
      {insight.readMinutes && <span>{insight.readMinutes} min read</span>}
    </p>
  );
}

export default function InsightCardView({
  insight,
  headingLevel = 3,
}: {
  insight: InsightCard;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="pd-sp-card pd-ins-card" data-spotlight>
      <span className="pd-ins-card__media">
        {insight.image ? (
          <ResponsiveImage
            src={insight.image.src}
            alt=""
            sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
            width={1152}
            height={864}
          />
        ) : (
          <span className="pd-ins-card__placeholder" aria-hidden="true" />
        )}
        <CategoryChip insight={insight} className="pd-ins-card__chip" />
      </span>
      <div className="pd-ins-card__body">
        <Heading className="pd-ins-card__title">
          <Link href={`/insights/${insight.slug}/`} className="pd-ins-card__link">
            {insight.title}
          </Link>
        </Heading>
        {insight.summary && <p className="pd-ins-card__text">{insight.summary}</p>}
        <div className="pd-ins-card__foot">
          <InsightMeta insight={insight} />
          <span className="pd-ins-card__go" aria-hidden="true">
            <ArrowRight />
          </span>
        </div>
      </div>
    </article>
  );
}

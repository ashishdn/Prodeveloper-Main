"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SpotlightArea } from "@/components/Spotlight";
import type { InsightCard } from "@/lib/exprovia-content";
import InsightCardView, { CategoryChip, InsightMeta } from "./InsightCardView";
import ResponsiveImage from "./ResponsiveImage";

// The insights list: the newest article as a large card, topic filters, a
// search box and the rest in a grid, nine more at a time.
// Styles: src/styles/sections/insights.css

const PAGE = 9;

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function LeadCard({ insight }: { insight: InsightCard }) {
  return (
    <SpotlightArea className="pd-ins-lead-wrap">
      <article className="pd-sp-card pd-ins-lead" data-spotlight>
        <span className="pd-ins-lead__media">
          {insight.image && (
            <ResponsiveImage
              src={insight.image.src}
              alt=""
              sizes="(min-width: 1024px) 700px, 100vw"
              width={1152}
              height={864}
              eager
            />
          )}
        </span>
        <div className="pd-ins-lead__body">
          <p className="pd-ins-lead__top">
            <span className="pd-ins-lead__badge">Latest article</span>
            <CategoryChip insight={insight} />
          </p>
          <h2 className="pd-ins-lead__title">
            <Link href={`/insights/${insight.slug}/`} className="pd-ins-card__link">
              {insight.title}
            </Link>
          </h2>
          {insight.summary && <p className="pd-ins-lead__text">{insight.summary}</p>}
          <InsightMeta insight={insight} className="pd-ins-lead__meta" />
          <span className="pd-btn pd-ins-lead__btn" aria-hidden="true">
            <span>Read article</span>
            <ButtonIcon />
          </span>
        </div>
      </article>
    </SpotlightArea>
  );
}

export default function InsightExplorer({ insights }: { insights: InsightCard[] }) {
  const [topic, setTopic] = useState("all");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(PAGE);

  // Topics with their article counts, largest first.
  const topics = useMemo(() => {
    const counts = new Map<string, { label: string; count: number; color?: string }>();
    for (const insight of insights) {
      if (!insight.category) continue;
      const entry = counts.get(insight.category) ?? { label: insight.categoryLabel, count: 0, color: insight.color };
      entry.count += 1;
      counts.set(insight.category, entry);
    }
    return [...counts.entries()].sort((a, b) => b[1].count - a[1].count);
  }, [insights]);

  const search = query.trim().toLowerCase();
  const filtering = topic !== "all" || search !== "";
  const matches = insights.filter(
    (insight) =>
      (topic === "all" || insight.category === topic) &&
      (!search || `${insight.title} ${insight.summary} ${insight.categoryLabel}`.toLowerCase().includes(search)),
  );
  // Without a filter the newest article leads in its own large card.
  const lead = filtering ? null : matches[0];
  const rest = lead ? matches.slice(1) : matches;
  const shown = rest.slice(0, limit);
  const left = rest.length - shown.length;

  const choose = (next: string) => {
    setTopic(next);
    setLimit(PAGE);
  };

  return (
    <>
      {lead && <LeadCard insight={lead} />}

      <div className="pd-ins-toolbar">
        <div className="pd-ins-topics" role="group" aria-label="Filter articles by topic">
          <button type="button" className="pd-ins-topic" aria-pressed={topic === "all"} onClick={() => choose("all")}>
            All topics
            <span className="pd-ins-topic__count">{insights.length}</span>
          </button>
          {topics.map(([slug, entry]) => (
            <button
              key={slug}
              type="button"
              className="pd-ins-topic"
              aria-pressed={topic === slug}
              onClick={() => choose(slug)}
            >
              {entry.label}
              <span className="pd-ins-topic__count">{entry.count}</span>
            </button>
          ))}
        </div>
        <label className="pd-ins-search">
          <span className="sr-only">Search articles</span>
          <SearchIcon />
          <input
            type="search"
            value={query}
            placeholder="Search articles"
            onChange={(event) => {
              setQuery(event.target.value);
              setLimit(PAGE);
            }}
          />
        </label>
      </div>

      <p className="pd-ins-status" aria-live="polite">
        {filtering
          ? `${matches.length} ${matches.length === 1 ? "article" : "articles"} found`
          : `${insights.length} articles`}
      </p>

      {shown.length > 0 ? (
        <SpotlightArea className="pd-ins-grid">
          {shown.map((insight) => (
            <InsightCardView key={insight.slug} insight={insight} headingLevel={2} />
          ))}
        </SpotlightArea>
      ) : (
        !lead && (
          <div className="pd-sol-empty">
            <p className="pd-sol-empty__title">No articles match</p>
            <p className="pd-sol-empty__text">Try another topic or a different word.</p>
            <div className="pd-sol-empty__actions">
              <button
                type="button"
                className="pd-btn pd-btn--dark"
                onClick={() => {
                  setQuery("");
                  choose("all");
                }}
              >
                <span>Show all articles</span>
                <ButtonIcon />
              </button>
            </div>
          </div>
        )
      )}

      {left > 0 && (
        <div className="pd-ins-more">
          <button type="button" className="pd-btn pd-btn--dark" onClick={() => setLimit((value) => value + PAGE)}>
            <span>Load more articles</span>
            <ButtonIcon direction="down" />
          </button>
          <p className="pd-ins-more__note">
            Showing {shown.length + (lead ? 1 : 0)} of {matches.length}
          </p>
        </div>
      )}
    </>
  );
}

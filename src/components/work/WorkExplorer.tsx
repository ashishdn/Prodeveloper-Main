"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ButtonIcon } from "@/components/ButtonIcon";
import SelectedWorkCard from "@/components/home/SelectedWorkCard";
import { SelectedWorksGrid } from "@/components/home/SelectedWorksGrid";
import { getProjectCardContent, getProjectTech, getProjectWebsiteUrl } from "@/lib/project-card";
import { plainText } from "@/lib/plain-text";
import type { WorkItem } from "@/services/projects";

// The /work explorer. The whole catalogue is on the page, so filtering and
// search run in the browser with no loading states:
// - Industry: one at a time, each with its project count. Counts follow the
//   current search, so they always say how many results a click will give.
// - Search: every word must match somewhere in the project's name, website,
//   industries, features or the tech it was built with ("next js", "nextjs"
//   and "Next.js" all match).
// - Sort, "popular tech" shortcuts, shareable URLs (?q=&industry=&sort=).
// Styles: src/styles/sections/work.css

export type WorkSort = "newest" | "az";

const PAGE_SIZE = 12;
const INDUSTRIES_SHOWN = 10;

const normalize = (value: string) =>
  value
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

type Entry = {
  item: WorkItem;
  name: string;
  date: number;
  /** Normalised text with spaces, and the same text with no spaces. */
  text: string;
  compact: string;
  industrySlugs: string[];
};

function buildEntries(items: WorkItem[]): Entry[] {
  return items.map((item) => {
    const { project } = item;
    const tags = project.tag_list ?? [];
    const card = getProjectCardContent(project.title.rendered, tags, {
      href: getProjectWebsiteUrl(project),
      fallbackKicker: "Client project",
    });
    const text = normalize(
      [
        plainText(project.title.rendered),
        card.domain ?? "",
        ...item.industries.map((industry) => industry.label),
        ...item.functionalities,
        ...tags.map(plainText),
      ].join(" "),
    );
    return {
      item,
      name: card.name,
      date: project.date ? Date.parse(project.date) || 0 : 0,
      text,
      compact: text.replace(/ /g, ""),
      industrySlugs: item.industries.map((industry) => industry.slug),
    };
  });
}

function matches(entry: Entry, words: string[]) {
  return words.every((word) => entry.text.includes(word) || entry.compact.includes(word));
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export default function WorkExplorer({
  items,
  initialQuery = "",
  initialIndustry = "",
  initialSort = "newest",
}: {
  items: WorkItem[];
  initialQuery?: string;
  initialIndustry?: string;
  initialSort?: WorkSort;
}) {
  const entries = useMemo(() => buildEntries(items), [items]);
  const [query, setQuery] = useState(initialQuery);
  const [industry, setIndustry] = useState(initialIndustry);
  const [sort, setSort] = useState<WorkSort>(initialSort);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [allIndustries, setAllIndustries] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const deferredQuery = useDeferredValue(query);

  // Every industry used by at least one project, most common first.
  const industries = useMemo(() => {
    const byslug = new Map<string, { slug: string; label: string; total: number }>();
    for (const entry of entries)
      for (const term of entry.item.industries) {
        const current = byslug.get(term.slug) ?? { ...term, total: 0 };
        current.total += 1;
        byslug.set(term.slug, current);
      }
    return [...byslug.values()].sort(
      (a, b) => b.total - a.total || a.label.localeCompare(b.label),
    );
  }, [entries]);

  const activeIndustry = industries.find((option) => option.slug === industry);
  const words = useMemo(() => normalize(deferredQuery).split(" ").filter(Boolean), [deferredQuery]);
  const searched = useMemo(
    () => (words.length ? entries.filter((entry) => matches(entry, words)) : entries),
    [entries, words],
  );
  const counts = useMemo(() => {
    const result = new Map<string, number>();
    for (const entry of searched)
      for (const slug of entry.industrySlugs) result.set(slug, (result.get(slug) ?? 0) + 1);
    return result;
  }, [searched]);
  const results = useMemo(() => {
    const list = activeIndustry
      ? searched.filter((entry) => entry.industrySlugs.includes(activeIndustry.slug))
      : [...searched];
    return sort === "az"
      ? list.sort((a, b) => a.name.localeCompare(b.name))
      : list.sort((a, b) => b.date - a.date);
  }, [searched, activeIndustry, sort]);

  // Tech that appears most often across the projects: one-click searches.
  const popularTech = useMemo(() => {
    const tally = new Map<string, number>();
    for (const entry of entries)
      for (const tag of entry.item.project.tag_list ?? []) {
        const tech = getProjectTech(plainText(tag));
        if (tech) tally.set(tech.label, (tally.get(tech.label) ?? 0) + 1);
      }
    return [...tally].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([label]) => label);
  }, [entries]);

  // Keep the URL shareable without adding history entries per keystroke.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (activeIndustry) params.set("industry", activeIndustry.slug);
      if (sort !== "newest") params.set("sort", sort);
      const next = `${window.location.pathname}${params.size ? `?${params}` : ""}${window.location.hash}`;
      if (next !== `${window.location.pathname}${window.location.search}${window.location.hash}`)
        window.history.replaceState(window.history.state, "", next);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [query, activeIndustry, sort]);

  // "/" jumps to the search box, as on most search-heavy sites.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
      searchRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const resetPaging = () => setVisible(PAGE_SIZE);
  const chooseIndustry = (slug: string) => {
    setIndustry((current) => (current === slug ? "" : slug));
    resetPaging();
  };
  const search = (value: string) => {
    setQuery(value);
    resetPaging();
  };
  const clearAll = () => {
    setQuery("");
    setIndustry("");
    resetPaging();
  };

  const collapsed =
    allIndustries || industries.length <= INDUSTRIES_SHOWN + 2
      ? industries
      : industries.slice(0, INDUSTRIES_SHOWN);
  // Keep a selected industry visible even when the list is collapsed.
  const shownIndustries =
    activeIndustry && !collapsed.includes(activeIndustry)
      ? [...collapsed, activeIndustry]
      : collapsed;

  const filtered = Boolean(words.length || activeIndustry);
  const signature = `${words.join(" ")}|${activeIndustry?.slug ?? ""}|${sort}`;

  const industryButton = (option: { slug: string; label: string } | null, count: number) => {
    const active = option ? activeIndustry?.slug === option.slug : !activeIndustry;
    return (
      <button
        key={option?.slug ?? "all"}
        type="button"
        className="pd-work-industry"
        aria-pressed={active}
        disabled={!active && count === 0}
        onClick={() => (option ? chooseIndustry(option.slug) : (setIndustry(""), resetPaging()))}
      >
        <span className="pd-work-industry__label">{option?.label ?? "All industries"}</span>
        <span className="pd-work-industry__count">{count}</span>
      </button>
    );
  };

  return (
    <section id="portfolio" className="pd-surface pd-surface--soft pd-work px-4 py-16 sm:px-6 md:py-24">
      <div className="relative mx-auto max-w-7xl">
        {/* ---------- Search + sort ---------- */}
        <div className="pd-work-toolbar">
          <label className="pd-work-search">
            <span className="sr-only">Search projects</span>
            <span className="pd-work-search__icon">
              <SearchIcon />
            </span>
            <input
              ref={searchRef}
              type="search"
              value={query}
              maxLength={200}
              autoComplete="off"
              spellCheck={false}
              placeholder="Search by name, industry, feature or tech…"
              onChange={(event) => search(event.currentTarget.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape" && query) {
                  event.preventDefault();
                  search("");
                }
              }}
            />
            {query ? (
              <button
                type="button"
                className="pd-work-search__clear"
                aria-label="Clear search"
                onClick={() => {
                  search("");
                  searchRef.current?.focus();
                }}
              >
                <CloseIcon />
              </button>
            ) : (
              <kbd className="pd-work-search__kbd" aria-hidden="true">/</kbd>
            )}
          </label>

          <div className="pd-work-sort" role="group" aria-label="Sort projects">
            {(
              [
                ["newest", "Newest"],
                ["az", "A–Z"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={sort === value}
                onClick={() => setSort(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {popularTech.length > 0 && (
          <div className="pd-work-popular">
            <span className="pd-work-popular__label">Popular:</span>
            {popularTech.map((label) => (
              <button
                key={label}
                type="button"
                className="pd-work-popular__chip"
                aria-pressed={normalize(query) === normalize(label)}
                onClick={() => search(normalize(query) === normalize(label) ? "" : label)}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <div className="pd-work-layout">
          {/* ---------- Industry ---------- */}
          <aside className="pd-work-sidebar" aria-label="Filter by industry">
            <div className="pd-work-panel" data-lenis-prevent>
              <p className="pd-work-panel__title">
                Industry
                <span>{industries.length}</span>
              </p>
              <div className="pd-work-industries">
                {industryButton(null, searched.length)}
                {shownIndustries.map((option) => industryButton(option, counts.get(option.slug) ?? 0))}
              </div>
              {industries.length > INDUSTRIES_SHOWN + 2 && (
                <button
                  type="button"
                  className="pd-work-panel__more"
                  aria-expanded={allIndustries}
                  onClick={() => setAllIndustries((value) => !value)}
                >
                  {allIndustries ? "Show fewer" : `Show all ${industries.length} industries`}
                </button>
              )}
            </div>
          </aside>

          {/* ---------- Results ---------- */}
          <div className="pd-work-results">
            <div className="pd-work-summary">
              <p role="status" className="pd-work-summary__count">
                Showing <strong>{results.length}</strong> of {entries.length} projects
              </p>
              {filtered && (
                <div className="pd-work-summary__chips">
                  {activeIndustry && (
                    <button type="button" className="pd-work-tag" onClick={() => chooseIndustry(activeIndustry.slug)}>
                      {activeIndustry.label}
                      <CloseIcon />
                    </button>
                  )}
                  {words.length > 0 && (
                    <button type="button" className="pd-work-tag" onClick={() => search("")}>
                      “{query.trim()}”
                      <CloseIcon />
                    </button>
                  )}
                  <button type="button" className="pd-work-summary__clear" onClick={clearAll}>
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {results.length > 0 ? (
              <SelectedWorksGrid key={signature} className="pd-work-grid">
                {results.slice(0, visible).map((entry) => (
                  <article key={entry.item.project.id} className="pd-work-grid__item">
                    <SelectedWorkCard project={entry.item.project} variant="showcase" kind="project" />
                  </article>
                ))}
              </SelectedWorksGrid>
            ) : (
              <div className="pd-work-empty">
                <p className="pd-work-empty__title">No projects match that.</p>
                <p>Try another word, check the spelling, or browse every industry.</p>
                <button type="button" className="pd-btn pd-btn--sm" onClick={clearAll}>
                  <span>Show all projects</span>
                  <ButtonIcon />
                </button>
              </div>
            )}

            {results.length > visible && (
              <div className="pd-work-more">
                <button type="button" className="pd-btn pd-btn--light" onClick={() => setVisible((count) => count + PAGE_SIZE)}>
                  <span>Show more projects ({results.length - visible} left)</span>
                  <ButtonIcon direction="down" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

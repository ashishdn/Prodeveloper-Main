"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ButtonIcon } from "@/components/ButtonIcon";
import { trackSpotlight } from "@/components/Spotlight";
import {
  plainToolName,
  techCategories,
  techTools,
  type TechCategoryId,
  type TechTool,
} from "@/data/tech-stack";
import { ArrowUpRight, CategoryIcon } from "./CategoryIcon";

type FilterId = TechCategoryId | "all";

// Logo sizing, in pixels for a reference tile width. Each logo gets the same
// visual area (times its `weight`), capped to the logo box, and the result is
// stored in cqi so logos scale with their tile at every breakpoint.
const REF_TILE = 104;
const LOGO_SIDE = 34;
const LOGO_MAX_W = 84;
const LOGO_MAX_H = 40;
/** How long tiles keep their staggered transition delays after a change. */
const WAVE_MS = 900;

const toCqi = (px: number) => Math.round((px / REF_TILE) * 10000) / 100;

function logoLayout(tool: TechTool) {
  const [left, top, right, bottom] = tool.ink;
  const inkW = right - left;
  const inkH = bottom - top;
  const ratio = inkW / inkH;
  const area = LOGO_SIDE * LOGO_SIDE * (tool.weight ?? 1);
  const w = Math.sqrt(area * ratio);
  const h = Math.sqrt(area / ratio);
  const scale = (w * Math.min(1, LOGO_MAX_W / w, LOGO_MAX_H / h)) / inkW;
  return {
    style: {
      "--w": toCqi(tool.width * scale),
      "--h": toCqi(tool.height * scale),
      "--x": toCqi((tool.width / 2 - (left + inkW / 2)) * scale),
      "--y": toCqi((tool.height / 2 - (top + inkH / 2)) * scale),
    } as CSSProperties,
    // Tiles top out a little above the reference width.
    sizes: `${Math.ceil(tool.width * scale * 1.1)}px`,
  };
}

const tiles = techTools.map((tool, index) => ({
  tool,
  index,
  name: plainToolName(tool),
  ...logoLayout(tool),
}));

const filters: { id: FilterId; label: string; blurb: string; count: number }[] = [
  {
    id: "all",
    label: "All tools",
    blurb:
      "Platforms, frameworks and tools from every part of a project. Pick a category to see where each one fits.",
    count: tiles.length,
  },
  ...techCategories.map((category) => ({
    ...category,
    count: tiles.filter(({ tool }) => tool.categories.includes(category.id)).length,
  })),
];

const listFormat = new Intl.ListFormat("en", { type: "conjunction" });

export default function TechStackExplorer() {
  const [active, setActive] = useState<FilterId>("all");
  const [announcement, setAnnouncement] = useState("");
  const gridRef = useRef<HTMLUListElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const waveTimer = useRef<number | undefined>(undefined);
  const activeIndex = filters.findIndex((filter) => filter.id === active);

  useEffect(() => () => window.clearTimeout(waveTimer.current), []);

  const select = (filter: (typeof filters)[number], button: HTMLButtonElement) => {
    if (filter.id === active) return;
    setActive(filter.id);

    const names = tiles
      .filter(({ tool }) => filter.id === "all" || tool.categories.includes(filter.id))
      .map(({ name }) => name);
    setAnnouncement(
      filter.id === "all"
        ? `Showing all ${tiles.length} tools.`
        : `${filter.label}: ${names.length} of ${tiles.length} tools highlighted: ${listFormat.format(names)}.`,
    );

    // Stagger the tiles' change for a moment, so it sweeps across the grid.
    const grid = gridRef.current;
    if (grid) {
      grid.setAttribute("data-wave", "");
      window.clearTimeout(waveTimer.current);
      waveTimer.current = window.setTimeout(() => grid.removeAttribute("data-wave"), WAVE_MS);
    }

    // On phones the filters are one swipeable row: bring the chosen one to the middle.
    const rail = railRef.current;
    if (rail && rail.scrollWidth > rail.clientWidth + 1) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      rail.scrollTo({
        left: button.offsetLeft - (rail.clientWidth - button.offsetWidth) / 2,
        behavior: reduce ? "auto" : "smooth",
      });
    }
  };

  return (
    <div className="pd-tech__layout">
      <div
        className="pd-tech__panel"
        data-reveal
        style={{ "--reveal-i": 1 } as CSSProperties}
      >
        <p className="pd-tech__panel-label" id="pd-tech-filter-label">
          Browse by category
        </p>
        <div
          ref={railRef}
          className="pd-tech__filters"
          role="group"
          aria-labelledby="pd-tech-filter-label"
          style={{ "--active": activeIndex } as CSSProperties}
        >
          <span className="pd-tech__thumb" aria-hidden="true" />
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className="pd-tech__filter"
              aria-pressed={filter.id === active}
              onClick={(event) => select(filter, event.currentTarget)}
            >
              <span className="pd-tech__filter-icon">
                <CategoryIcon id={filter.id} />
              </span>
              <span className="pd-tech__filter-label">{filter.label}</span>{" "}
              <span className="pd-tech__count">
                {filter.count}
                <span className="sr-only"> tools</span>
              </span>
            </button>
          ))}
        </div>

        <div className="pd-tech__notes">
          {filters.map((filter) => (
            <div
              key={filter.id}
              className="pd-tech__note"
              data-active={filter.id === active || undefined}
              aria-hidden={filter.id !== active || undefined}
            >
              <p className="pd-tech__note-title">
                {filter.label}{" "}
                <span>{filter.count} tools</span>
              </p>
              <p className="pd-tech__note-text">{filter.blurb}</p>
            </div>
          ))}
        </div>

        <div className="pd-tech__ask">
          <p>
            <strong>Not sure which stack fits?</strong>{" "}
            <span>Tell me about your project and I&rsquo;ll help you pick the right tools.</span>
          </p>
          <a href="#contact" className="pd-btn pd-btn--sm">
            <span>Let&rsquo;s talk</span>
            <ButtonIcon />
          </a>
        </div>
      </div>

      {/* No scroll reveal on the board: fading it in re-blended every
          multiply logo (data-matte) on each frame and stuttered the scroll. */}
      <div className="pd-tech__board">
        <ul
          ref={gridRef}
          className="pd-tech__grid"
          aria-label="Tech stack"
          onPointerMove={trackSpotlight}
        >
          {tiles.map(({ tool, index, name, style, sizes }) => {
            const state =
              active === "all" ? undefined : tool.categories.includes(active) ? "on" : "off";
            const body = (
              <>
                <span className="pd-tech__dot" aria-hidden="true" />
                <span className="pd-tech__logo" style={style}>
                  <Image
                    src={tool.src}
                    alt=""
                    width={tool.width}
                    height={tool.height}
                    sizes={sizes}
                    draggable={false}
                    data-matte={tool.matte || undefined}
                  />
                </span>
                <span className="pd-tech__name">{tool.name}</span>
              </>
            );

            return (
              <li
                key={name}
                className="pd-tech__cell"
                style={{ "--i": index } as CSSProperties}
              >
                {tool.service ? (
                  <Link
                    href={tool.service.href}
                    className="pd-tech__tile"
                    data-spotlight
                    data-state={state}
                  >
                    {body}
                    <span className="pd-tech__go" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                    <span className="sr-only">: {tool.service.label} service</span>
                  </Link>
                ) : (
                  <div className="pd-tech__tile" data-spotlight data-state={state}>
                    {body}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}

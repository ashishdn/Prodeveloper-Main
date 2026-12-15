"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

type Phase = { id: string; title: string; chapters: { id: string; navLabel: string }[] };

const pad = (n: number) => String(n).padStart(2, "0");
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * The sticky "Case study roadmap" beside the chapters (large screens): every
 * phase with all its chapters, and a reading progress bar. The title and bar
 * stay put; only the list scrolls when it is taller than the screen. One
 * highlight slides to the chapter being read, and the list glides to keep it
 * in view, so a change of chapter never jumps. Links jump to the phase or
 * chapter.
 */
export default function CaseStudyRoadmap({ phases }: { phases: Phase[] }) {
  const ids = phases.flatMap((phase) => phase.chapters.map((chapter) => chapter.id));
  const [active, setActive] = useState(ids[0] ?? "");
  const [marker, setMarker] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const glide = useRef(0);

  // Which chapter is being read: the last one whose top has passed a line a
  // third of the way down the screen. A phase header counts as its first
  // chapter, so jumping to a phase marks it.
  useEffect(() => {
    const targets = phases
      .flatMap((phase) => [
        { el: document.getElementById(phase.id), id: phase.chapters[0]?.id },
        ...phase.chapters.map((chapter) => ({ el: document.getElementById(chapter.id), id: chapter.id })),
      ])
      .filter((target): target is { el: HTMLElement; id: string } => Boolean(target.el && target.id));
    if (!targets.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.32;
      let current = targets[0].id;
      for (const target of targets) {
        if (target.el.getBoundingClientRect().top <= line) current = target.id;
        else break;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
    // The phases come from the server and do not change on this page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Place the sliding highlight on the current chapter (also after a resize).
  useLayoutEffect(() => {
    const box = list.current;
    if (!box) return;
    const place = () => {
      const link = box.querySelector<HTMLElement>("[aria-current]");
      if (!link) return;
      const outer = box.getBoundingClientRect();
      const rect = link.getBoundingClientRect();
      setMarker({
        x: rect.left - outer.left,
        y: rect.top - outer.top + box.scrollTop,
        w: rect.width,
        h: rect.height,
      });
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(box);
    return () => observer.disconnect();
  }, [active]);

  // Glide the list (never the page) so the current chapter stays in view.
  useEffect(() => {
    const box = list.current;
    if (!box || !marker || box.scrollHeight <= box.clientHeight) return;
    const margin = 72;
    const { y, h } = marker;
    if (y >= box.scrollTop + margin && y + h <= box.scrollTop + box.clientHeight - margin) return;
    const from = box.scrollTop;
    const to = Math.max(0, Math.min(box.scrollHeight - box.clientHeight, y - box.clientHeight * 0.4));
    if (Math.abs(to - from) < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      box.scrollTop = to;
      return;
    }
    cancelAnimationFrame(glide.current);
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 450);
      box.scrollTop = from + (to - from) * ease(t);
      if (t < 1) glide.current = requestAnimationFrame(step);
    };
    glide.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(glide.current);
  }, [marker]);

  const index = Math.max(0, ids.indexOf(active));
  const progress = ids.length > 1 ? index / (ids.length - 1) : 1;

  return (
    <nav className="pd-cs2-map" aria-label="Case study roadmap">
      <div className="pd-cs2-map__head">
        <p className="pd-cs2-map__title">Case study roadmap</p>
        <div className="pd-cs2-map__bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>
      <div ref={list} className="pd-cs2-map__scroll" data-lenis-prevent>
        <span
          className="pd-cs2-map__marker"
          aria-hidden="true"
          style={
            marker
              ? ({
                  opacity: 1,
                  transform: `translate(${marker.x}px, ${marker.y}px)`,
                  width: marker.w,
                  height: marker.h,
                } as CSSProperties)
              : undefined
          }
        />
        <ol className="pd-cs2-map__phases">
          {phases.map((phase, phaseIndex) => {
            const open = phase.chapters.some((chapter) => chapter.id === active);
            return (
              <li key={phase.id} data-open={open || undefined}>
                <a href={`#${phase.id}`} className="pd-cs2-map__phase">
                  <span aria-hidden="true">{pad(phaseIndex + 1)}</span>
                  {phase.title}
                </a>
                <ol className="pd-cs2-map__chapters">
                  {phase.chapters.map((chapter) => (
                    <li key={chapter.id}>
                      <a href={`#${chapter.id}`} aria-current={chapter.id === active ? "location" : undefined}>
                        {chapter.navLabel}
                      </a>
                    </li>
                  ))}
                </ol>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

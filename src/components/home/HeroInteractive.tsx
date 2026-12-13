"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Hero wrapper. The cards and the diagram stay still under the pointer (a
 * pointer parallax made their glass and text shimmer). The intro animations
 * wait (paused on their first frame, via [data-hero-wait] in brand.css)
 * until the web fonts are in, so the headline never jumps mid-animation when
 * a font swaps. On a full page load HERO_FAILSAFE_SCRIPT
 * (src/lib/hero-failsafe.ts) releases them before React hydrates; this
 * covers client-side navigation to the home page.
 */
export function HeroStage({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let raf = 0;
    const fonts = document.fonts?.ready ?? Promise.resolve();
    const cap = new Promise((resolve) => window.setTimeout(resolve, 1200));
    void Promise.race([fonts, cap]).then(() => {
      raf = requestAnimationFrame(() => {
        raf = requestAnimationFrame(() => {
          if (!cancelled) setReady(true);
        });
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={className} data-hero-wait={ready ? undefined : ""} suppressHydrationWarning>
      {children}
    </div>
  );
}

const speedRows = [
  { score: 42, label: "Without optimization" },
  { score: 98, label: "With ProDeveloper" },
];

/** Floating PageSpeed card: the optimized switch flips on during the intro. */
export function SpeedCard({ style }: { style?: CSSProperties }) {
  const [active, setActive] = useState(0);
  const touched = useRef(false);
  const card = useRef<HTMLDivElement>(null);

  // The switch flips shortly after the card has risen into view. Its intro
  // can wait for the fonts and may already be over when this runs, so it
  // follows the animation itself rather than a fixed delay.
  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    const flip = () => {
      timer = window.setTimeout(() => {
        if (!cancelled && !touched.current) setActive(1);
      }, reducedMotion() ? 0 : 500);
    };
    const intro = card.current
      ?.getAnimations()
      .find((animation) => (animation as CSSAnimation).animationName === "pd-rise");
    if (intro) intro.finished.then(flip, flip);
    else flip();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={card}
      className="pd-float pd-float--speed pd-anim pd-anim--rise"
      style={style}
    >
      <p className="pd-float__title">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
        </svg>
        PageSpeed score
      </p>
      {speedRows.map((row, index) => (
        <button
          key={row.label}
          type="button"
          className="pd-speed-row"
          aria-pressed={active === index}
          onClick={() => {
            touched.current = true;
            setActive(index);
          }}
        >
          <span className="pd-speed-row__score">{row.score}</span>
          <span className="pd-speed-row__meta">
            <span>{row.label}</span>
            <span className="pd-speed-row__bar">
              <i style={{ width: `${row.score}%` }} />
            </span>
          </span>
          <span className="pd-switch" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}

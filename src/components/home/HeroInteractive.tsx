"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** How far the layers drift, as a share of their --depth (px at the edge). */
const DRIFT = 0.55;
/** Share of the remaining distance covered per frame: lower is softer. */
const EASE = 0.06;

type Layer = { node: HTMLElement; depth: number };

/**
 * Hero wrapper: the diagram and floating cards (elements with a --depth)
 * drift a few pixels with the mouse. One requestAnimationFrame loop eases the
 * offset towards the pointer and writes `translate` straight onto those
 * layers, so the motion stays soft and continuous (no CSS transition being
 * restarted on every pointer event, no inherited custom property making the
 * whole hero restyle each frame). The loop stops once everything settles.
 */
export function HeroStage({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const layers = useRef<Layer[] | null>(null);
  // The intro animations wait (paused on their first frame, via
  // [data-hero-wait] in brand.css) until the web fonts are in, so the
  // headline never jumps mid-animation when a font swaps. On a full page load
  // HERO_FAILSAFE_SCRIPT (src/lib/hero-failsafe.ts) releases them before
  // React hydrates; this covers client-side navigation to the home page.
  const [ready, setReady] = useState(false);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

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

  const getLayers = () => {
    if (!layers.current && ref.current) {
      layers.current = Array.from(
        ref.current.querySelectorAll<HTMLElement>(".pd-float, .pd-flow"),
      )
        .map((node) => ({
          node,
          depth:
            Number.parseFloat(getComputedStyle(node).getPropertyValue("--depth")) || 0,
        }))
        .filter((layer) => layer.depth !== 0);
    }
    return layers.current ?? [];
  };

  const step = () => {
    const now = current.current;
    const goal = target.current;
    now.x += (goal.x - now.x) * EASE;
    now.y += (goal.y - now.y) * EASE;
    const settled =
      Math.abs(goal.x - now.x) < 0.0005 && Math.abs(goal.y - now.y) < 0.0005;
    if (settled) {
      now.x = goal.x;
      now.y = goal.y;
    }
    for (const { node, depth } of getLayers()) {
      const k = depth * DRIFT;
      node.style.translate = `${(now.x * k).toFixed(2)}px ${(now.y * k).toFixed(2)}px`;
    }
    frame.current = settled ? 0 : requestAnimationFrame(step);
  };

  const run = () => {
    if (!frame.current) frame.current = requestAnimationFrame(step);
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    const node = ref.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    target.current = {
      x: Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1)),
      y: Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 1)),
    };
    run();
  };

  const leave = () => {
    target.current = { x: 0, y: 0 };
    run();
  };

  return (
    <div
      ref={ref}
      className={className}
      data-hero-wait={ready ? undefined : ""}
      suppressHydrationWarning
      onPointerMove={move}
      onPointerLeave={leave}
    >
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

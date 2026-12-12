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

/**
 * Hero wrapper: exposes the pointer position as --px / --py (-1 to 1) so the
 * diagram and floating cards can drift a few pixels with the mouse.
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

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const node = ref.current;
      if (!node) return;
      const box = node.getBoundingClientRect();
      const x = ((clientX - box.left) / box.width) * 2 - 1;
      const y = ((clientY - box.top) / box.height) * 2 - 1;
      node.style.setProperty("--px", x.toFixed(3));
      node.style.setProperty("--py", y.toFixed(3));
    });
  };

  const leave = () => {
    cancelAnimationFrame(frame.current);
    ref.current?.style.setProperty("--px", "0");
    ref.current?.style.setProperty("--py", "0");
  };

  return (
    <div
      ref={ref}
      className={className}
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

  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        if (!touched.current) setActive(1);
      },
      reducedMotion() ? 0 : 3900,
    );
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="pd-float pd-float--speed pd-anim pd-anim--rise" style={style}>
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

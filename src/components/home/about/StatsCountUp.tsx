"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { trackSpotlight } from "@/components/Spotlight";

const DURATION = 1800;
const STAGGER = 120;
/**
 * Share of a card that must be above the bottom 5% of the screen to start
 * its count. Low on purpose: the count then runs while the card's scroll
 * reveal fades it in, so a reader who stops scrolling never sees a card
 * sitting at zero.
 */
const THRESHOLD = 0.25;
const easeOut = (t: number) => 1 - (1 - t) ** 4;

type Counter = {
  numbers: { node: HTMLElement; to: number }[];
  rings: { node: SVGElement; to: number }[];
};

const paint = ({ numbers, rings }: Counter, progress: number) => {
  for (const { node, to } of numbers) node.textContent = String(Math.round(to * progress));
  for (const { node, to } of rings) node.style.strokeDashoffset = String(1 - to * progress);
};

/**
 * The About section's stat list. The first time a card scrolls into view,
 * its `[data-count-to]` numbers count up from zero and its
 * `[data-count-ring]` arcs (pathLength 1) draw in step with them. All cards
 * on one row start together, left to right. It also feeds the cursor
 * spotlight on the `data-spotlight` cards.
 *
 * The server HTML already holds the final values, so nothing moves without
 * JavaScript, with reduced motion, or for a card that is already on screen
 * when the page loads (no jump from the final number back to zero). Text is
 * written straight to the DOM in one rAF loop: no per-frame React state.
 */
export function StatsCountUp({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Cards that are off screen wait at zero; the others keep their values.
    const waiting = new Map<HTMLElement, Counter>();
    for (const card of Array.from(list.children) as HTMLElement[]) {
      const box = card.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) continue;
      const counter: Counter = {
        numbers: Array.from(
          card.querySelectorAll<HTMLElement>("[data-count-to]"),
          (node) => ({ node, to: Number(node.dataset.countTo) }),
        ),
        rings: Array.from(
          card.querySelectorAll<SVGElement>("[data-count-ring]"),
          (node) => ({ node, to: Number(node.dataset.countRing) }),
        ),
      };
      paint(counter, 0);
      waiting.set(card, counter);
    }
    if (!waiting.size) return;

    // Start time of every card that is counting.
    const running = new Map<Counter, number>();
    let frame = 0;
    const tick = (now: number) => {
      for (const [counter, start] of running) {
        const t = Math.min(1, Math.max(0, (now - start) / DURATION));
        paint(counter, easeOut(t));
        if (t === 1) running.delete(counter);
      }
      frame = running.size ? requestAnimationFrame(tick) : 0;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const now = performance.now();
        let order = 0;
        for (const { target, isIntersecting, intersectionRatio } of entries) {
          // The first entry for each card arrives at once, below the threshold.
          if (!isIntersecting || intersectionRatio < THRESHOLD - 0.01) continue;
          // Start the card's whole row (same layout top), left to right.
          const row = (target as HTMLElement).offsetTop;
          for (const [card, counter] of waiting) {
            if (card.offsetTop !== row) continue;
            waiting.delete(card);
            observer.unobserve(card);
            running.set(counter, now + order++ * STAGGER);
          }
        }
        if (!waiting.size) observer.disconnect();
        if (running.size && !frame) frame = requestAnimationFrame(tick);
      },
      { threshold: THRESHOLD, rootMargin: "0px 0px -5% 0px" },
    );
    for (const card of waiting.keys()) observer.observe(card);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      for (const counter of [...waiting.values(), ...running.keys()]) paint(counter, 1);
    };
  }, []);

  return (
    <ul ref={ref} className={className} onPointerMove={trackSpotlight}>
      {children}
    </ul>
  );
}

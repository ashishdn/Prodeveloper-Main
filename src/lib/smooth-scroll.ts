import type Lenis from "lenis";

/**
 * Site-wide smooth scrolling helpers.
 *
 * `<SmoothScroll />` (mounted once in the root layout) owns the Lenis instance
 * and registers it here, so any client component can scroll through it without
 * importing Lenis or knowing whether it is running. Lenis only runs for mouse /
 * trackpad users who have not asked for reduced motion; everyone else keeps the
 * browser's native scrolling and these helpers fall back to `window.scrollTo`.
 */

type Controller = {
  lenis: Lenis;
  /** Makes sure the on-demand animation loop is running. */
  wake: () => void;
};

let controller: Controller | null = null;

/** Called by `<SmoothScroll />` only. */
export function registerLenis(next: Controller | null) {
  controller = next;
}

/** The running Lenis instance, or `null` when native scrolling is in use. */
export function getLenis(): Lenis | null {
  return controller?.lenis ?? null;
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Stops any smooth scroll / wheel inertia that is still running, so it cannot
 * fight a scroll position set by the router or the browser (route changes,
 * back / forward). Leaves a stopped instance stopped (an open menu owns it).
 */
export function haltScroll() {
  const lenis = getLenis();
  if (!lenis || lenis.isStopped || !lenis.isScrolling) return;
  lenis.stop();
  lenis.start();
}

/** A number (document y in px), "top" / "bottom", an element, or "#id". */
export type ScrollTarget = number | "top" | "bottom" | Element | string;

export type ScrollToTargetOptions = {
  /** Added to the landing position in px (negative stops higher up). */
  offset?: number;
  /** Jump straight there without animating. */
  immediate?: boolean;
  onComplete?: () => void;
};

function resolveElement(target: string): Element | null {
  if (target.startsWith("#")) {
    try {
      return document.getElementById(decodeURIComponent(target.slice(1)));
    } catch {
      return document.getElementById(target.slice(1));
    }
  }
  try {
    return document.querySelector(target);
  } catch {
    return null;
  }
}

/**
 * Document y (px) a target lands at. Elements honour `scroll-padding-top` on
 * <html> (the floating header clearance set in smooth.css) and their own
 * `scroll-margin-top`, exactly like the browser does for anchors.
 */
export function resolveScrollTop(target: ScrollTarget, offset = 0): number | null {
  const root = document.documentElement;
  const max = Math.max(0, root.scrollHeight - root.clientHeight);
  let top: number;
  if (typeof target === "number") top = target;
  else if (target === "top") top = 0;
  else if (target === "bottom") top = max;
  else {
    const element = typeof target === "string" ? resolveElement(target) : target;
    if (!element) return null;
    const padding = Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const margin = Number.parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
    top = element.getBoundingClientRect().top + window.scrollY - padding - margin;
  }
  return Math.min(Math.max(0, top + offset), max);
}

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

/** Longer jumps take a little longer, but never drag (0.7s to 1.35s). */
const durationFor = (distance: number) =>
  Math.min(1.35, Math.max(0.7, 0.45 + distance / 3500));

/**
 * Smoothly scrolls the page to a target, through Lenis when it is running and
 * with the native smooth `window.scrollTo` otherwise. Instant for users who
 * prefer reduced motion. Returns false when the target does not exist.
 */
export function scrollToTarget(
  target: ScrollTarget,
  { offset = 0, immediate = false, onComplete }: ScrollToTargetOptions = {},
) {
  const lenis = getLenis();
  // Content may have grown since Lenis last measured (debounced); refresh its
  // scroll limit so anchors near the bottom are not clamped short.
  lenis?.resize();
  const top = resolveScrollTop(target, offset);
  if (top === null) return false;
  const instant = immediate || prefersReducedMotion();

  if (lenis && controller) {
    lenis.scrollTo(top, {
      immediate: instant,
      force: true,
      duration: durationFor(Math.abs(top - window.scrollY)),
      easing: easeInOutCubic,
      onComplete: () => onComplete?.(),
    });
    controller.wake();
    return true;
  }

  window.scrollTo({ top, behavior: instant ? "instant" : "smooth" });
  if (onComplete) {
    if (instant || Math.abs(window.scrollY - top) < 1) onComplete();
    else {
      let timer = 0;
      const done = () => {
        window.clearTimeout(timer);
        window.removeEventListener("scrollend", done);
        onComplete();
      };
      window.addEventListener("scrollend", done, { once: true });
      timer = window.setTimeout(done, 1600);
    }
  }
  return true;
}

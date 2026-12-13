"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useLayoutEffect, useRef } from "react";
import {
  getLenis,
  haltScroll,
  prefersReducedMotion,
  registerLenis,
  scrollToTarget,
} from "@/lib/smooth-scroll";

/**
 * True when the wheel happens over a scroll container (menu, filter list,
 * table...) that can still scroll in that direction, so it keeps native
 * scrolling. At its end an uncontained container lets the page take over,
 * a contained one (`overscroll-behavior: contain`) keeps the wheel.
 * <body> / <html> are skipped: body's `overflow-x: hidden` is the viewport's.
 */
function overNestedScroller(event: Event, deltaX: number, deltaY: number) {
  const horizontal = Math.abs(deltaX) > Math.abs(deltaY);
  const delta = horizontal ? deltaX : deltaY;
  for (const node of event.composedPath()) {
    if (!(node instanceof HTMLElement)) continue;
    if (node === document.body || node === document.documentElement) break;
    const max = horizontal
      ? node.scrollWidth - node.clientWidth
      : node.scrollHeight - node.clientHeight;
    if (max < 1) continue;
    const style = getComputedStyle(node);
    const overflow = horizontal ? style.overflowX : style.overflowY;
    if (overflow !== "auto" && overflow !== "scroll" && overflow !== "overlay")
      continue;
    const position = horizontal ? node.scrollLeft : node.scrollTop;
    if (delta > 0 ? position < max - 1 : position > 1) return true;
    const overscroll = horizontal
      ? style.overscrollBehaviorX
      : style.overscrollBehaviorY;
    if (overscroll !== "auto") return true;
  }
  return false;
}

/** Moves keyboard focus to an anchor target, like a native anchor jump. */
function focusTarget(target: HTMLElement) {
  if (!target.matches("a[href], button, input, select, textarea, [tabindex]")) {
    target.setAttribute("tabindex", "-1");
    target.setAttribute("data-scroll-focus", "");
    target.addEventListener(
      "blur",
      () => {
        target.removeAttribute("tabindex");
        target.removeAttribute("data-scroll-focus");
      },
      { once: true },
    );
  }
  target.focus({ preventScroll: true });
}

function decodeHash(hash: string) {
  try {
    return decodeURIComponent(hash);
  } catch {
    return hash;
  }
}

/**
 * Route changes land at the top of the new page instantly: Next.js scrolls in
 * a layout effect, and this kills any wheel inertia / smooth scroll left over
 * from the previous page before the next animation frame could undo it.
 */
function RouteScrollReset() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    haltScroll();
    getLenis()?.resize();
  }, [pathname]);
  return null;
}

/**
 * Smooth (Lenis) wheel scrolling for mouse and trackpad users. Touch keeps the
 * browser's native scrolling, and nothing is smoothed for people who prefer
 * reduced motion. Also makes same-page anchor links (#contact, #process...)
 * glide to their target below the floating header.
 */
export default function SmoothScroll() {
  const shieldRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let lenis: Lenis | null = null;
    let frame = 0;
    let menuOpen = false;

    // While the wheel drives the page, the content slides under a resting
    // pointer: every card it crosses would light up and fade again, which
    // reads as the page shaking. A transparent shield over the content
    // (below the header) takes the pointer until the glide ends or the mouse
    // really moves. Only the shield itself changes, so turning it on and off
    // restyles one element, not the page.
    const shield = shieldRef.current;
    const wheelOn = () => {
      if (shield && !shield.hasAttribute("data-on")) shield.setAttribute("data-on", "");
    };
    const wheelOff = () => {
      if (shield?.hasAttribute("data-on")) shield.removeAttribute("data-on");
    };
    const onPointerMove = (event: PointerEvent) => {
      if (Math.abs(event.movementX) + Math.abs(event.movementY) > 2) wheelOff();
    };

    // The animation loop only runs while Lenis is actually animating, so an
    // idle page does not spend a requestAnimationFrame callback every frame.
    const tick = (time: number) => {
      frame = 0;
      if (!lenis) return;
      lenis.raf(time);
      if (lenis.isScrolling === "smooth") frame = requestAnimationFrame(tick);
      else wheelOff();
    };
    const wake = () => {
      if (!lenis || frame) return;
      lenis.time = 0; // first frame steps by 0 instead of the whole idle gap
      frame = requestAnimationFrame(tick);
    };

    const create = () => {
      lenis = new Lenis({
        autoRaf: false,
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        anchors: false, // handled below (header offset, focus, history)
        stopInertiaOnNavigate: true,
        virtualScroll: ({ deltaX, deltaY, event }) => {
          if (event.type !== "wheel") return true;
          // A drawer or modal has locked the page: leave the wheel to it.
          if (document.body.style.overflow === "hidden") return false;
          if (overNestedScroller(event, deltaX, deltaY)) return false;
          wheelOn();
          return true;
        },
      });
      lenis.on("virtual-scroll", wake);
      if (menuOpen) lenis.stop();
      registerLenis({ lenis, wake });
    };
    const destroy = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      registerLenis(null);
      lenis?.destroy();
      lenis = null;
      wheelOff();
    };
    const sync = () => {
      const wanted = finePointer.matches && !reduceMotion.matches;
      if (wanted && !lenis) create();
      else if (!wanted && lenis) destroy();
    };

    // The mobile menu and the showcase filter drawer announce themselves.
    const onMenu = (event: Event) => {
      menuOpen = Boolean((event as CustomEvent<boolean>).detail);
      if (!lenis) return;
      if (menuOpen) lenis.stop();
      else lenis.start();
    };

    // Same-page anchors. Capture phase on window runs before React's handlers,
    // so a <Link href="#id"> sees defaultPrevented and leaves this to us.
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        prefersReducedMotion() // keep the browser's instant anchor jump
      )
        return;
      const link =
        event.target instanceof Element
          ? event.target.closest("a[href]")
          : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      if (
        (link.target && link.target !== "_self") ||
        link.hasAttribute("download") ||
        link.dataset.smoothScroll === "off"
      )
        return;
      const url = new URL(link.href);
      if (
        !url.hash ||
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        url.search !== window.location.search
      )
        return;
      const id = decodeHash(url.hash.slice(1));
      const toTop = id === "" || id.toLowerCase() === "top";
      const target = toTop ? null : document.getElementById(id);
      if (!toTop && !target) return;

      event.preventDefault();
      if (url.hash !== window.location.hash)
        window.history.pushState(null, "", url.hash);
      const go = () => {
        scrollToTarget(target ?? "top");
        if (target) focusTarget(target);
      };
      // A menu closing because of this click still locks the page; start
      // once it has let go.
      if (getLenis()?.isStopped || document.body.style.overflow === "hidden")
        requestAnimationFrame(() => requestAnimationFrame(go));
      else go();
    };

    // Back / forward: the browser restores the position; stop any glide first.
    const onPopState = () => haltScroll();

    sync();
    reduceMotion.addEventListener("change", sync);
    finePointer.addEventListener("change", sync);
    document.addEventListener("site-menu", onMenu);
    window.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      reduceMotion.removeEventListener("change", sync);
      finePointer.removeEventListener("change", sync);
      document.removeEventListener("site-menu", onMenu);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      destroy();
    };
  }, []);

  // usePathname needs a Suspense boundary under cacheComponents on routes
  // whose params are only known at request time.
  return (
    <>
      <div ref={shieldRef} className="pd-scroll-shield" aria-hidden="true" />
      <Suspense fallback={null}>
        <RouteScrollReset />
      </Suspense>
    </>
  );
}

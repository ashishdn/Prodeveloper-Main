"use client";

import { useLayoutEffect } from "react";

/**
 * Adds classes to <body> while the rendering page is mounted. Use it instead
 * of `body:has(.page-marker) ...` selectors: an ancestor :has() makes Chrome
 * re-check the whole document's styles on every DOM change (e.g. a counting
 * number), which stutters scrolling.
 */
export default function BodyClass({ className }: { className: string }) {
  useLayoutEffect(() => {
    const names = className.split(/\s+/).filter(Boolean);
    document.body.classList.add(...names);
    return () => document.body.classList.remove(...names);
  }, [className]);
  return null;
}

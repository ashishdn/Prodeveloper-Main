"use client";

import { useEffect, useRef } from "react";

/**
 * Marks the closest <section> with `data-inview` while any part of it is on
 * screen (plus a small margin). CSS uses it to pause decorative looping
 * animations off screen, so they stop repainting while the visitor scrolls
 * elsewhere. Renders an empty, hidden span.
 */
export default function InViewFlag({ margin = "200px 0px" }: { margin?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = ref.current?.closest("section");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => section.toggleAttribute("data-inview", entry.isIntersecting),
      { rootMargin: margin },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      section.removeAttribute("data-inview");
    };
  }, [margin]);

  return <span ref={ref} hidden />;
}

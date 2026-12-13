"use client";

import type { PointerEvent, ReactNode } from "react";

// Tracks the pointer over any descendant marked `data-spotlight` and exposes
// its position as --mx / --my, which the card CSS uses for a soft glow.
export function trackSpotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const card = (event.target as HTMLElement).closest<HTMLElement>(
    "[data-spotlight]",
  );
  if (!card || !event.currentTarget.contains(card)) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${event.clientX - box.left}px`);
  card.style.setProperty("--my", `${event.clientY - box.top}px`);
}

export function SpotlightArea({
  children,
  className,
  id,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  /** A list element when the cards are list items. */
  as?: "div" | "ul" | "ol";
}) {
  return (
    <Tag id={id} className={className} onPointerMove={trackSpotlight}>
      {children}
    </Tag>
  );
}

"use client";

import type { ReactNode } from "react";
import { trackSpotlight } from "@/components/Spotlight";

// Grid wrapper for project cards. It only feeds the cursor spotlight: card
// screenshots are static hero images (no hover scrolling), so nothing moves.
export function SelectedWorksGrid({
  children,
  id,
  className = "grid grid-cols-1 gap-8 md:grid-cols-2",
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Kept for existing callers; no longer used. */
  refreshKey?: string | number;
}) {
  return (
    <div id={id} className={className} onPointerMove={trackSpotlight}>
      {children}
    </div>
  );
}

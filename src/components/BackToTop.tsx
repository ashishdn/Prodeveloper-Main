"use client";

import { scrollToTarget } from "@/lib/smooth-scroll";

export function BackToTop() {
  return (
    <button
      type="button"
      className="pd-footer__top"
      aria-label="Back to top"
      // Glides through Lenis when it is running, native smooth scroll
      // otherwise, and jumps instantly for reduced-motion users.
      onClick={() => scrollToTarget("top")}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}

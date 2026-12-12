import type { ReactNode } from "react";

/**
 * Section shell for "Why choose us". Its two blurred background blobs
 * (#blob-why-1, #blob-why-2) used to drift in endless GSAP tweens; that kept a
 * main-thread frame running on every tick for as long as the page was open,
 * even with the section off screen, and fought smooth scrolling. They now
 * stay still, so this no longer needs to be a client component.
 */
export function WhyChooseUsMotion({ children }: { children: ReactNode }) {
  return (
    <section className="relative py-24 lg:py-40 px-6 bg-brand-dark overflow-hidden">
      {children}
    </section>
  );
}

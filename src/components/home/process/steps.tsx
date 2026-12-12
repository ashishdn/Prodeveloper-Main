import type { ReactNode } from "react";

export type ProcessStep = {
  title: string;
  description: string;
  /** What the client receives from this step (shown as chips). */
  deliverables: string[];
  /** Inner paths of a 24 x 24 lucide-style icon. */
  icon: ReactNode;
};

// How a website project with Nizam runs, start to finish.
export const processSteps: ProcessStep[] = [
  {
    title: "Discovery & Strategy",
    description:
      "We talk through your goals, audience and must-have features, then pick the right platform and agree on a clear sitemap and scope.",
    deliverables: ["Goals & audience", "Platform choice", "Sitemap & scope"],
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
      </>
    ),
  },
  {
    title: "UX & UI Design",
    description:
      "Wireframes first, then a polished Figma design built around your brand, with every layout planned for desktop, tablet and mobile.",
    deliverables: ["Wireframes", "Figma design", "Responsive layouts"],
    icon: (
      <>
        <path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z" />
        <path d="m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18" />
        <path d="m2.3 2.3 7.286 7.286" />
        <circle cx="11" cy="11" r="2" />
      </>
    ),
  },
  {
    title: "Development",
    description:
      "A pixel-perfect build on the right platform, whether that's WordPress, Shopify, Webflow, Wix or Next.js, with an easy CMS and the CRM or API integrations you need.",
    deliverables: ["Pixel-perfect build", "CMS setup", "CRM & API integrations"],
    icon: (
      <>
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
      </>
    ),
  },
  {
    title: "Optimization & QA",
    description:
      "Every page is tuned for speed and Core Web Vitals, given on-page SEO basics, hardened for security and tested across browsers and devices.",
    deliverables: ["Core Web Vitals", "SEO & security", "Cross-device QA"],
    icon: (
      <>
        <path d="m12 14 4-4" />
        <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      </>
    ),
  },
  {
    title: "Launch",
    description:
      "I deploy the site, set up your domain, hosting and analytics, then hand everything over with training so your team can run it with confidence.",
    deliverables: ["Deployment", "Domain & hosting", "Handover & training"],
    icon: (
      <>
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </>
    ),
  },
  {
    title: "Support & Growth",
    description:
      "After launch I stay on hand with 24/7 support, maintenance and updates, and new features whenever your business is ready to grow.",
    deliverables: ["24/7 support", "Maintenance & updates", "New features"],
    icon: (
      <>
        <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
        <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
      </>
    ),
  },
];

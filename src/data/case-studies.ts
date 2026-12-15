/**
 * Written case study content for the project pages (/work/<slug>).
 *
 * Every project already gets a full case study page built from its WordPress
 * data (name, screenshot, platform, features, industry and live link). Add an
 * entry here only when you want to tell the story of a project in your own
 * words. Each block is optional and is shown only when you fill it in, so you
 * can start with just an overview and add the rest later.
 *
 * The key is the project's slug: the last part of its page address, e.g.
 *   /work/olivers-travels-luxury-villas-house-rentals
 *                     └──────────────── slug ──────────────────┘
 *
 * Please only write what is true for that client (real goals, real work, real
 * results). Example:
 *
 *   "olivers-travels-luxury-villas-house-rentals": {
 *     overview: "What the client does and what the website needed to do.",
 *     challenge: "The main problem or goal at the start of the project.",
 *     solution: "What you built and how you approached it.",
 *     results: [
 *       "A short, factual outcome per line.",
 *       "Another outcome.",
 *     ],
 *     gallery: [
 *       // Extra screenshots: files in /public (e.g. "/assets/case-studies/oliver-1.webp")
 *       // or images uploaded to https://prodeveloper2.com/wp-content/uploads/...
 *       "/assets/case-studies/oliver-1.webp",
 *     ],
 *     // Redesigns only: the old site, shown as "before" next to the new one.
 *     before: "/assets/case-studies/oliver-before.webp",
 *     // The case study post for this project on /case-studies/. Leave it out
 *     // when the post uses the same slug as the project.
 *     caseStudy: "olivers-travels",
 *   },
 *
 * Every project page has a "View case study" button. It opens
 * /case-studies/<caseStudy or the project slug>/, so the button works as
 * soon as that case study is published.
 */

export type CaseStudyContent = {
  /** A short introduction to the client and the project. */
  overview?: string;
  /** The problem or goal the project started from. */
  challenge?: string;
  /** What was built and how. */
  solution?: string;
  /** Factual outcomes, one per line. */
  results?: string[];
  /** Extra screenshots for the hero slideshow: paths in /public or prodeveloper2.com upload URLs. */
  gallery?: string[];
  /**
   * For a redesign: a screenshot of the old site (path in /public or a
   * prodeveloper2.com upload URL). The project page then shows a before /
   * after comparison with the current screenshot.
   */
  before?: string;
  /**
   * Marks the project as a redesign (true) or not (false). Leave it out to
   * go by the WordPress data: a "WordPress Redesign" industry or tag.
   */
  redesign?: boolean;
  /** Slug of the case study post on /case-studies/ (defaults to the project slug). */
  caseStudy?: string;
};

export const caseStudies: Record<string, CaseStudyContent> = {
  // Add entries here, keyed by project slug (see the example above).
};

/** The /case-studies/ page the project's "View case study" button opens. */
export function getCaseStudyHref(slug: string): string {
  const target = getCaseStudyContent(slug)?.caseStudy?.trim().replace(/^\/+|\/+$/g, "") || slug;
  return `/case-studies/${encodeURIComponent(target)}/`;
}

/** The written content for one project, or undefined when there is none. */
export function getCaseStudyContent(slug: string): CaseStudyContent | undefined {
  return Object.prototype.hasOwnProperty.call(caseStudies, slug) ? caseStudies[slug] : undefined;
}

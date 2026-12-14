/**
 * The headline numbers used across the site (home, about, FAQ, client
 * feedback, contact, case studies, footer). Change them here and every
 * page follows. The average rating is not here: it is worked out live from
 * the reviews API (src/components/reviews/LiveRating.tsx).
 */
export const siteStats = {
  /** Years of experience. */
  years: 8,
  /** Projects delivered. */
  projects: 1000,
  /** Happy clients. */
  clients: 500,
} as const;

/** "8+", "1000+", "500+". */
export const plus = (value: number) => `${value}+`;

/**
 * Shown only if the reviews API cannot be reached: the live average when
 * this was written (599 reviews, all 5 stars).
 */
export const fallbackRating = 5;

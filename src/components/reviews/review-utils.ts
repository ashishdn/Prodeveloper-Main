import { toTenth } from "@/components/home/FeedbackCard";
import type { Review, ReviewSummary, ReviewTone } from "@/lib/exprovia-content";

/** Cards on the home page show about this many characters of a long review. */
export const PREVIEW_LENGTH = 170;

/**
 * The start of a long review for a card: cut at the last word break before
 * `limit` (never inside a word), with an ellipsis. Short reviews come back
 * as they are.
 */
export function previewQuote(quote: string, limit = PREVIEW_LENGTH): { text: string; cut: boolean } {
  const text = quote.trim();
  if (text.length <= limit) return { text, cut: false };
  const head = text.slice(0, limit + 1);
  const space = head.lastIndexOf(" ");
  const cut = (space > limit * 0.6 ? head.slice(0, space) : text.slice(0, limit)).replace(/[\s,;:.\-–—]+$/, "");
  return { text: `${cut}…`, cut: true };
}

/** One decimal, never rounded up: 5 → "5.0", 4.96 → "4.9". */
export const formatAverage = (average: number) => toTenth(average).toFixed(1);

/** "5.0 average across 39 reviews." */
export function summaryLine(summary: ReviewSummary) {
  return `${formatAverage(summary.average)} average across ${summary.count} ${summary.count === 1 ? "review" : "reviews"}.`;
}

const TONES: ReviewTone[] = ["p", "s", "t"];

/** The initial's background: the review's own tone, else p / s / t in turn. */
export const toneFor = (review: Review, index: number): ReviewTone => review.tone ?? TONES[index % TONES.length];

/** Round-robin into columns, so a masonry layout still reads in API order. */
export function columns<T>(items: T[], count: number): { item: T; index: number }[][] {
  const cols: { item: T; index: number }[][] = Array.from({ length: count }, () => []);
  items.forEach((item, index) => cols[index % count].push({ item, index }));
  return cols;
}

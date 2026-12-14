import { Suspense } from "react";
import { StarRow } from "@/components/home/FeedbackCard";
import { fallbackRating } from "@/data/site-stats";
import { findReviewSummary } from "@/lib/exprovia-api";
import { formatAverage } from "./review-utils";

/**
 * The average client rating, worked out live from the reviews API, for use
 * anywhere on the site so every page shows the same figure. Each piece
 * streams in on its own; the fallback keeps the same size, so nothing shifts.
 */
async function average() {
  return (await findReviewSummary())?.average ?? fallbackRating;
}

async function Score() {
  return formatAverage(await average());
}

async function Stars({ className }: { className?: string }) {
  return <StarRow rating={await average()} className={className} />;
}

/** "5.0" */
export function RatingScore() {
  return (
    <Suspense fallback={<span className="invisible">0.0</span>}>
      <Score />
    </Suspense>
  );
}

/** Five stars filled to the average. */
export function RatingStars({ className = "" }: { className?: string }) {
  return (
    <Suspense fallback={<StarRow rating={5} className={`invisible ${className}`} />}>
      <Stars className={className} />
    </Suspense>
  );
}

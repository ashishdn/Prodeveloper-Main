import Skeleton from "@/components/Skeleton";
import { SectionHeading } from "@/components/SectionHeading";
import { findReviewSummary, findReviews } from "@/lib/exprovia-api";
import { ReviewSummaryCard } from "./HomeReviews";
import ReviewGrid from "./ReviewGrid";

/** Cards shown at first; each "Load more reviews" adds LOAD_STEP more. */
const FIRST = 20;
const LOAD_STEP = 10;

/**
 * Every live review from the Exprovia API in API order (no featured group),
 * as on the home page: long reviews show a preview and "Learn more" opens the
 * whole review in a popup. Hidden when the API refuses.
 */
export default async function AllReviews() {
  const [reviews, summary] = await Promise.all([findReviews(), findReviewSummary()]);
  if (!reviews?.length) return null;

  return (
    <section id="reviews" className="pd-surface pd-surface--white pd-rv-section px-6 py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="pd-rv-head">
          <SectionHeading
            align="left"
            eyebrow="Client Reviews"
            title="What Clients"
            accent="Say"
            description="Reviews from the founders, marketers and teams I've designed and built websites for. Open any review to read it in full."
          />
          {summary && (
            <div className="pd-rv-head__side">
              <ReviewSummaryCard summary={summary} faces={reviews.filter((review) => review.avatarUrl)} />
            </div>
          )}
        </div>

        <ReviewGrid reviews={reviews} initial={FIRST} step={LOAD_STEP} />
      </div>
    </section>
  );
}

export function AllReviewsSkeleton() {
  return (
    <section className="pd-surface pd-surface--white pd-rv-section px-6 py-20 md:py-28" aria-busy="true" aria-label="Loading client reviews">
      <div className="relative z-10 mx-auto max-w-7xl" aria-hidden="true">
        <div className="pd-rv-head">
          <div className="w-full max-w-xl space-y-4">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-12 w-4/5" />
            <Skeleton className="h-4 w-full" />
          </div>
          <Skeleton className="h-[108px] w-full max-w-sm rounded-[22px]" />
        </div>
        <div className="pd-rv-featured">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="pd-rv-card pd-rv-card--skeleton min-h-64">
              <Skeleton className="h-4 w-24" />
              <div className="mt-5 space-y-2.5">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-3.5 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

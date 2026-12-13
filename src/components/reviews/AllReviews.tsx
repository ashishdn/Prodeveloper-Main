import Skeleton from "@/components/Skeleton";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import { findReviewSummary, findReviews } from "@/lib/exprovia-api";
import type { Review } from "@/lib/exprovia-content";
import { ReviewSummaryCard } from "./HomeReviews";
import ReviewCard from "./ReviewCard";
import { columns } from "./review-utils";

type Item = { review: Review; index: number };

/**
 * Cards in columns that still read in API order: dealt round-robin into
 * columns on wide screens; on narrow screens the columns dissolve
 * (display: contents) and every card falls back to its place in the list.
 */
function Masonry({ items, count, size }: { items: Item[]; count: 2 | 3; size: "md" | "lg" }) {
  return (
    <SpotlightArea className={`pd-rv-masonry pd-rv-masonry--${count}`}>
      {columns(items, count).map((column, col) => (
        <div key={col} className="pd-rv-masonry__col">
          {column.map(({ item, index }) => (
            <ReviewCard key={item.review.id} review={item.review} index={item.index} size={size} order={index} />
          ))}
        </div>
      ))}
    </SpotlightArea>
  );
}

/**
 * Every live review from the Exprovia API, whole: featured ones first and
 * large, then the rest, each group in API order. Hidden when the API refuses.
 */
export default async function AllReviews() {
  const [reviews, summary] = await Promise.all([findReviews(), findReviewSummary()]);
  if (!reviews?.length) return null;

  const items = reviews.map((review, index) => ({ review, index }));
  const featured = items.filter(({ review }) => review.featured);
  const rest = items.filter(({ review }) => !review.featured);

  return (
    <section id="reviews" className="pd-surface pd-surface--white pd-rv-section px-6 py-20 md:py-28">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="pd-rv-head">
          <SectionHeading
            align="left"
            eyebrow="Client Reviews"
            title="What Clients"
            accent="Say"
            description="Reviews from the founders, marketers and teams I've designed and built websites for, shown in full."
          />
          {summary && (
            <div className="pd-rv-head__side">
              <ReviewSummaryCard summary={summary} faces={reviews.filter((review) => review.avatarUrl)} />
            </div>
          )}
        </div>

        {featured.length > 0 && (
          <div className="pd-rv-group">
            <h3 className="pd-rv-group__title">Featured reviews</h3>
            <Masonry items={featured} count={2} size="lg" />
          </div>
        )}

        {rest.length > 0 && (
          <div className="pd-rv-group">
            {featured.length > 0 && <h3 className="pd-rv-group__title">More client reviews</h3>}
            <Masonry items={rest} count={3} size="md" />
          </div>
        )}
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

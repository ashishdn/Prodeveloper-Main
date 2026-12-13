import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import Skeleton from "@/components/Skeleton";
import { StarRow } from "@/components/home/FeedbackCard";
import { findFeaturedReviews, findReviewSummary } from "@/lib/exprovia-api";
import type { Review, ReviewSummary } from "@/lib/exprovia-content";
import FeaturedReviewGrid from "./FeaturedReviewGrid";
import { ReviewAvatar } from "./ReviewCard";
import { formatAverage, summaryLine } from "./review-utils";

type Tone = "dark" | "light";

const sectionClass = (tone: Tone) =>
  `pd_reveal pd-surface ${tone === "dark" ? "pd-surface--dark pd-reviews-dark" : "pd-surface--white"} pd-rv-section px-6 py-20 md:py-28 lg:py-32`;

/** Average, stars and "5.0 average across 39 reviews.", with a few client faces. */
export function ReviewSummaryCard({ summary, faces = [] }: { summary: ReviewSummary; faces?: Review[] }) {
  return (
    <div className="pd-rating-card pd-rv-summary">
      <span className="pd-rating-card__score">{formatAverage(summary.average)}</span>
      <div className="min-w-0">
        <StarRow rating={summary.average} />
        <p className="pd-rating-card__title">Client rating</p>
        <p className="pd-rating-card__meta">{summaryLine(summary)}</p>
      </div>
      {faces.length > 0 && (
        <span className="pd-rv-faces max-sm:hidden" aria-hidden="true">
          {faces.slice(0, 4).map((review, index) => (
            <ReviewAvatar key={review.id} review={review} index={index} />
          ))}
        </span>
      )}
    </div>
  );
}

function AllReviewsLink() {
  return (
    <Link href="/client-feedback/" className="pd-btn">
      <span>Read All Reviews</span>
      <ButtonIcon />
    </Link>
  );
}

/**
 * Featured client reviews from the Exprovia API (at most 6, in API order).
 * Hidden when there are none or the API refuses; the summary line hides on
 * its own when the API has no average.
 */
export default async function HomeReviews({ tone = "dark" }: { tone?: Tone }) {
  const [reviews, summary] = await Promise.all([findFeaturedReviews(), findReviewSummary()]);
  if (!reviews.length) return null;
  // The little face row prefers clients with a photo.
  const faces = [...reviews.filter((review) => review.avatarUrl), ...reviews.filter((review) => !review.avatarUrl)];

  return (
    <section id="reviews" className={sectionClass(tone)}>
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="pd-rv-head">
          <SectionHeading
            align="left"
            tone={tone}
            eyebrow="Testimonials"
            title="Loved by"
            accent="Clients"
            description="Honest words from founders, marketers and teams I've designed and built websites for."
          />
          <div className="pd-rv-head__side">
            {summary && <ReviewSummaryCard summary={summary} faces={faces} />}
            <AllReviewsLink />
          </div>
        </div>

        <FeaturedReviewGrid reviews={reviews} />
      </div>
    </section>
  );
}

export function HomeReviewsSkeleton({ tone = "dark" }: { tone?: Tone }) {
  return (
    <section className={sectionClass(tone)} aria-busy="true" aria-label="Loading client reviews">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="pd-rv-head" aria-hidden="true">
          <div className="w-full max-w-xl space-y-4">
            <Skeleton tone={tone} className="h-4 w-28" />
            <Skeleton tone={tone} className="h-12 w-4/5" />
            <Skeleton tone={tone} className="h-4 w-full" />
          </div>
          <Skeleton tone={tone} className="h-[108px] w-full max-w-sm rounded-[22px]" />
        </div>
        <div className="pd-rv-featured" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="pd-rv-card pd-rv-card--skeleton">
              <Skeleton tone={tone} className="h-4 w-24" />
              <div className="mt-5 space-y-2.5">
                <Skeleton tone={tone} className="h-3.5 w-full" />
                <Skeleton tone={tone} className="h-3.5 w-full" />
                <Skeleton tone={tone} className="h-3.5 w-2/3" />
              </div>
              <div className="mt-auto flex items-center gap-3 pt-8">
                <Skeleton tone={tone} className="size-11 shrink-0 rounded-full" />
                <Skeleton tone={tone} className="h-3.5 w-32" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

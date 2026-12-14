import type { CSSProperties } from "react";
import { StarRow } from "@/components/home/FeedbackCard";
import { sizedImage, type Review } from "@/lib/exprovia-content";
import { previewQuote, toneFor } from "./review-utils";

/** The client's photo, or their initial on the dashboard colour / tone. */
export function ReviewAvatar({ review, index, className = "" }: { review: Review; index: number; className?: string }) {
  if (review.avatarUrl) {
    return (
      <span className={`pd-rv-avatar ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary is not in next.config images. */}
        <img src={sizedImage(review.avatarUrl, 128)} alt="" width={64} height={64} loading="lazy" decoding="async" />
      </span>
    );
  }
  return (
    <span
      className={`pd-rv-avatar pd-rv-avatar--initial ${className}`}
      data-tone={toneFor(review, index)}
      style={review.color ? ({ "--rv-color": review.color } as CSSProperties) : undefined}
    >
      {review.name.trim().charAt(0).toUpperCase()}
    </span>
  );
}

export function ReviewAuthor({ review, index }: { review: Review; index: number }) {
  return (
    <figcaption className="pd-rv-card__author">
      <ReviewAvatar review={review} index={index} />
      <span className="pd-rv-card__who">
        <span className="pd-rv-card__name">{review.name}</span>
        {review.project && <span className="pd-rv-card__project">{review.project}</span>}
      </span>
    </figcaption>
  );
}

function QuoteMark() {
  return (
    <svg className="pd-rv-card__mark" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M13 8c-4.4 1.6-7.5 5.4-7.5 10.3V24h8.2v-8.2H9.6c.2-2.9 2-5 4.6-6.1L13 8zm14 0c-4.4 1.6-7.5 5.4-7.5 10.3V24h8.2v-8.2h-4.1c.2-2.9 2-5 4.6-6.1L27 8z" />
    </svg>
  );
}

/**
 * One review. `preview` (home) shows the first ~170 characters and a
 * "Learn more" button that calls `onMore`; otherwise the whole review shows.
 */
export default function ReviewCard({
  review,
  index,
  size = "md",
  preview = false,
  onMore,
  batchOrder,
}: {
  review: Review;
  index: number;
  size?: "md" | "lg";
  preview?: boolean;
  onMore?: () => void;
  /** Place in a batch just loaded with "Load more": the card fades in, staggered. */
  batchOrder?: number;
}) {
  const { text, cut } = preview ? previewQuote(review.quote) : { text: review.quote, cut: false };
  const short = review.quote.length <= 110;

  return (
    <figure
      className={`pd-rv-card pd-rv-card--${size}`}
      data-spotlight
      data-new={batchOrder === undefined ? undefined : ""}
      style={batchOrder === undefined ? undefined : ({ "--rv-o": batchOrder } as CSSProperties)}
    >
      <div className="pd-rv-card__top">
        <StarRow rating={review.rating} />
        <QuoteMark />
      </div>

      <blockquote className={`pd-rv-card__quote ${short ? "pd-rv-card__quote--short" : ""}`}>
        <p>{text}</p>
      </blockquote>

      {cut && onMore && (
        <button type="button" className="pd-rv-card__more" onClick={onMore} aria-haspopup="dialog">
          Learn more
          <span className="sr-only"> about the review from {review.name}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      <ReviewAuthor review={review} index={index} />
    </figure>
  );
}

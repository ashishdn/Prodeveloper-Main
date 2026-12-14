import Image from "next/image";
import type { CSSProperties } from "react";
import { plainText } from "@/lib/plain-text";
import type { FeedbackResponse } from "@/services/feedback";

export const avatarGradients = [
  "linear-gradient(135deg, rgb(var(--rgb-brand-green)), rgb(var(--rgb-brand-hover)))",
  "linear-gradient(135deg, #60a5fa, #2563eb)",
  "linear-gradient(135deg, #fbbf24, #d97706)",
  "linear-gradient(135deg, #2dd4bf, #0f766e)",
  "linear-gradient(135deg, #f472b6, #be185d)",
];

/** Cut (never rounded up) to one decimal: 4.96 → 4.9, so 5.0 means every review is 5 stars. */
export const toTenth = (value: number) => Math.floor(value * 10 + 1e-9) / 10;

function Star({ on }: { on?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" data-on={on || undefined}>
      <path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" />
    </svg>
  );
}

/**
 * Five stars filled to `rating` (0-5), cut to one decimal like the score
 * beside it: 4.7 is four full stars and one 70% full (a lit star clipped
 * over an unlit one).
 */
export function StarRow({ rating, className = "" }: { rating: number; className?: string }) {
  const value = Math.min(5, Math.max(0, toTenth(rating)));
  return (
    <span className={`pd-stars ${className}`} role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, star) => {
        const fill = Math.min(1, Math.max(0, value - star));
        if (fill === 0 || fill === 1) return <Star key={star} on={fill === 1} />;
        return (
          <span key={star} className="pd-star-part" style={{ "--star-fill": `${Math.round(fill * 100)}%` } as CSSProperties}>
            <Star />
            <Star on />
          </span>
        );
      })}
    </span>
  );
}

export default function FeedbackCard({
  feedback,
  index,
  defaultRating = 0,
}: {
  feedback: FeedbackResponse;
  index: number;
  defaultRating?: number;
}) {
  const name = plainText(feedback.title.rendered);
  const quote = plainText(feedback.content.rendered);
  const avatar = feedback._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const rating = Math.max(
    0,
    Math.min(5, Number(feedback.rating) || defaultRating),
  );
  const short = quote.length <= 70;

  return (
    <figure className="feedback-item pd-review" data-spotlight>
      <div className="pd-review__top">
        {rating > 0 ? <StarRow rating={rating} /> : <span />}
        <svg className="pd-review__mark" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M13 8c-4.4 1.6-7.5 5.4-7.5 10.3V24h8.2v-8.2H9.6c.2-2.9 2-5 4.6-6.1L13 8zm14 0c-4.4 1.6-7.5 5.4-7.5 10.3V24h8.2v-8.2h-4.1c.2-2.9 2-5 4.6-6.1L27 8z" />
        </svg>
      </div>

      <blockquote className={`pd-review__text ${short ? "pd-review__text--lg" : ""}`}>
        <p>{quote}</p>
      </blockquote>

      <figcaption className="pd-review__author">
        <span className="pd-review__avatar">
          {avatar ? (
            <Image
              width={96}
              height={96}
              src={avatar}
              sizes="44px"
              alt=""
              loading="lazy"
            />
          ) : (
            <span
              className="pd-review__initial"
              style={{ background: avatarGradients[index % avatarGradients.length] }}
            >
              {name.charAt(0).toUpperCase()}
            </span>
          )}
        </span>
        <span className="pd-review__who">
          <span className="pd-review__name">{name}</span>
          <span className="pd-review__role">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 1.5l2.1 1.6 2.6-.2.8 2.5 2.2 1.4-.8 2.5.8 2.5-2.2 1.4-.8 2.5-2.6-.2L10 18.5l-2.1-1.6-2.6.2-.8-2.5-2.2-1.4.8-2.5-.8-2.5 2.2-1.4.8-2.5 2.6.2z" />
              <path d="M6.8 10.2l2.2 2.2 4.3-4.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Verified Client
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

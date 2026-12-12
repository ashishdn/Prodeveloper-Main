"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { plainText } from "@/lib/plain-text";
import type { FeedbackResponse } from "@/services/feedback";
import { StarRow, avatarGradients } from "./FeedbackCard";

/** Time each review stays open before the stack moves on by itself. */
const AUTOPLAY_MS = 4500;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function Avatar({ src, name, index, size }: { src?: string; name: string; index: number; size: number }) {
  return (
    <span className="pd-avatar" style={{ width: size, height: size }}>
      {src ? (
        <Image src={src} alt="" width={size * 2} height={size * 2} sizes={`${size}px`} />
      ) : (
        <span style={{ background: avatarGradients[index % avatarGradients.length] }}>
          {name.charAt(0).toUpperCase()}
        </span>
      )}
    </span>
  );
}

function Chevron({ up }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={up ? "m18 15-6-6-6 6" : "m6 9 6 6 6-6"} />
    </svg>
  );
}

type Review = {
  id: number;
  name: string;
  quote: string;
  avatar?: string;
  rating: number;
};

/**
 * Every review's version of one piece, stacked in a single grid cell. Only
 * the current one is shown; the others are faded out, hidden from assistive
 * tech and inert. The cell is as big as the biggest version, so swapping
 * reviews never changes a size or moves anything: the content just
 * cross-fades in place.
 */
function Layers({
  reviews,
  current,
  className = "",
  render,
}: {
  reviews: Review[];
  current: number;
  className?: string;
  render: (review: Review, index: number) => ReactNode;
}) {
  return (
    <span className={`pd-stack__layers ${className}`}>
      {reviews.map((review, index) => {
        const on = index === current;
        return (
          <span
            key={review.id}
            className="pd-stack__layer"
            data-on={on || undefined}
            aria-hidden={!on || undefined}
            inert={!on}
          >
            {render(review, index)}
          </span>
        );
      })}
    </span>
  );
}

function Person({ review, index }: { review: Review; index: number }) {
  return (
    <>
      <span className="pd-quote__person">
        <Avatar src={review.avatar} name={review.name} index={index} size={40} />
        <span className="pd-quote__who">
          <strong>{review.name}</strong>
          <span>Verified Client</span>
        </span>
      </span>
      <Rating rating={review.rating} />
    </>
  );
}

function Rating({ rating }: { rating: number }) {
  return (
    <span className="pd-quote__rating">
      <StarRow rating={rating} />
      <span className="pd-quote__score">{rating.toFixed(1)}</span>
    </span>
  );
}

/**
 * Review carousel in three fixed rows: the previous review (folded), the
 * current one (open) and the next one (folded). The rows never move or
 * resize; changing reviews cross-fades their content in place. It advances
 * on its own (the ring on the next button shows the countdown) and pauses on
 * hover, keyboard focus, or when it is off screen. Wraps around at both ends.
 */
export default function ReviewStack({
  items,
  defaultRating = 5,
}: {
  items: FeedbackResponse[];
  defaultRating?: number;
}) {
  const count = items.length;
  const [active, setActive] = useState(0);
  const [announce, setAnnounce] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );
  const autoplay = count > 1 && !reducedMotion;

  const reviews: Review[] = items.map((item) => ({
    id: item.id,
    name: plainText(item.title.rendered),
    quote: plainText(item.content.rendered),
    avatar: item._embedded?.["wp:featuredmedia"]?.[0]?.source_url,
    rating: Math.max(0, Math.min(5, Number(item.rating) || defaultRating)),
  }));

  const wrap = (index: number) => ((index % count) + count) % count;
  const previous = wrap(active - 1);
  const next = wrap(active + 1);

  const goTo = (index: number, byUser = true) => {
    setAnnounce(byUser);
    setActive(wrap(index));
  };

  // Pause the countdown while the stack is off screen or the tab is hidden.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !autoplay) return;
    let onScreen = true;
    const sync = () =>
      root.toggleAttribute(
        "data-paused",
        !onScreen || document.visibilityState !== "visible",
      );
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { threshold: 0.25 },
    );
    observer.observe(root);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      root.removeAttribute("data-paused");
    };
  }, [autoplay]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  if (count === 0) return null;
  const current = reviews[active];

  const folded = (target: number, label: string) => (
    <li className="pd-stack__item" data-state="near">
      <div className="pd-stack__clip">
        <article className="pd-quote">
          <button
            type="button"
            className="pd-quote__head"
            onClick={() => goTo(target)}
            aria-label={`${label}: review by ${reviews[target].name}`}
          >
            <Layers
              reviews={reviews}
              current={target}
              className="pd-stack__layers--head"
              render={(review, index) => <Person review={review} index={index} />}
            />
          </button>
        </article>
      </div>
    </li>
  );

  return (
    <div
      ref={rootRef}
      className="pd-stack pd-stack--slots"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client reviews"
      onKeyDown={onKeyDown}
    >
      <ol className="pd-stack__list">
        {count > 2 && folded(previous, "Previous")}

        <li className="pd-stack__item" data-state="active" data-open>
          <div className="pd-stack__clip">
            <article className="pd-quote" aria-label={`Review by ${current.name}`}>
              <div className="pd-quote__head">
                <span className="pd-quote__brand" aria-hidden="true">
                  <span className="pd-quote__mark">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 2 3 7v10l9 5 9-5V7z" />
                      <path d="m9 10-2 2 2 2M15 10l2 2-2 2" />
                    </svg>
                  </span>
                  <span className="pd-quote__brand-name">ProDeveloper</span>
                  <span className="pd-quote__nav">
                    <span>Services</span>
                    <span>Projects</span>
                    <span>Reviews</span>
                  </span>
                </span>
                <Layers
                  reviews={reviews}
                  current={active}
                  className="pd-stack__layers--rating"
                  render={(review) => <Rating rating={review.rating} />}
                />
              </div>

              <div className="pd-quote__body">
                <div className="pd-quote__body-inner">
                  <div className="pd-quote__panel">
                    <Layers
                      reviews={reviews}
                      current={active}
                      className="pd-stack__layers--panel"
                      render={(review, index) => (
                        <span
                          className={`pd-stack__slide ${review.quote.length <= 80 ? "pd-quote__panel--short" : ""}`}
                        >
                          <blockquote>
                            <p>&ldquo;{review.quote}&rdquo;</p>
                          </blockquote>
                          <span className="pd-quote__author">
                            <Avatar src={review.avatar} name={review.name} index={index} size={44} />
                            <span className="pd-quote__who">
                              <strong>{review.name}</strong>
                              <span>
                                Verified Client &middot; Review {index + 1} of {count}
                              </span>
                            </span>
                          </span>
                        </span>
                      )}
                    />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </li>

        {count > 1 && folded(next, "Next")}
      </ol>

      {count > 1 && (
        <div className="pd-stack__nav">
          <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous review">
            <Chevron up />
          </button>
          <button type="button" onClick={() => goTo(active + 1)} aria-label="Next review">
            {autoplay && (
              <svg key={active} className="pd-stack__ring" viewBox="0 0 58 58" aria-hidden="true">
                <circle
                  cx="29"
                  cy="29"
                  r="27.5"
                  pathLength={1}
                  style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                  onAnimationEnd={() => goTo(active + 1, false)}
                />
              </svg>
            )}
            <Chevron />
          </button>
        </div>
      )}
      <p className="sr-only" aria-live={announce ? "polite" : "off"}>
        {`Review ${active + 1} of ${count}: ${current.name}`}
      </p>
    </div>
  );
}

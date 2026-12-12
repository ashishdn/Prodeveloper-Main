"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import { plainText } from "@/lib/plain-text";
import type { FeedbackResponse } from "@/services/feedback";
import { StarRow, avatarGradients } from "./FeedbackCard";

/** Time each review stays open before the stack moves on by itself. */
const AUTOPLAY_MS = 6000;

type CardState = "active" | "near" | "hidden";

/** Three cards stay in view; at either end the window slides so the stack keeps the same number of rows. */
function cardState(index: number, active: number, count: number): CardState {
  if (index === active) return "active";
  const first = Math.max(0, Math.min(active - 1, count - 3));
  return index >= first && index < first + 3 ? "near" : "hidden";
}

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

/**
 * Vertical review carousel: the current review is open, with its neighbours
 * folded above and below it. It advances on its own (the ring on the next
 * button shows the countdown) and pauses on hover, keyboard focus, or when
 * it is off screen. Every open panel gets the height of the tallest review,
 * so changing reviews never changes the section's height.
 */
export default function ReviewStack({
  items,
  defaultRating = 5,
}: {
  items: FeedbackResponse[];
  defaultRating?: number;
}) {
  const count = items.length;
  const [view, setView] = useState(() => {
    const start = count > 1 ? 1 : 0;
    return { active: start, previous: start };
  });
  const { active, previous } = view;
  const [announce, setAnnounce] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );
  const autoplay = count > 1 && !reducedMotion;

  // Wraps around at both ends.
  const goTo = (index: number, byUser = true) => {
    setAnnounce(byUser);
    setView((current) => ({
      active: ((index % count) + count) % count,
      previous: current.active,
    }));
  };

  // Give every panel the height of the tallest one. Re-measured when the
  // width changes (text rewraps) and once web fonts have loaded.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let cancelled = false;
    let width = -1;

    const measure = () => {
      if (cancelled) return;
      list.style.removeProperty("--pd-panel-h");
      let tallest = 0;
      list.querySelectorAll<HTMLElement>(".pd-quote__panel").forEach((panel) => {
        tallest = Math.max(tallest, panel.offsetHeight);
      });
      list.style.setProperty("--pd-panel-h", `${Math.ceil(tallest)}px`);
    };

    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.width);
      if (next === width) return;
      width = next;
      measure();
    });
    observer.observe(list);
    void document.fonts?.ready.then(measure);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [items]);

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

  return (
    <div
      ref={rootRef}
      className="pd-stack"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client reviews"
      onKeyDown={onKeyDown}
    >
      <ol ref={listRef} className="pd-stack__list">
        {items.map((item, index) => {
          const name = plainText(item.title.rendered);
          const quote = plainText(item.content.rendered);
          const avatar = item._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
          const rating = Math.max(0, Math.min(5, Number(item.rating) || defaultRating));
          const state = cardState(index, active, count);
          const before = cardState(index, previous, count);
          // A card entering or leaving the window only animates its row; its
          // body snaps (an outgoing open card stays open while it folds away),
          // so the cards going out and coming in always add up to the same
          // height, even when the stack wraps around.
          const snap = state === "hidden" || before === "hidden";
          const open = state === "active" || (snap && before === "active");

          return (
            <li
              key={item.id}
              className="pd-stack__item"
              data-state={state}
              data-open={open || undefined}
              data-snap={snap || undefined}
              aria-hidden={state === "hidden" || undefined}
              inert={state === "hidden"}
            >
              <div className="pd-stack__clip">
                <article className="pd-quote" aria-label={`Review by ${name}`}>
                  <button
                    type="button"
                    className="pd-quote__head"
                    onClick={() => goTo(index)}
                    aria-expanded={state === "active"}
                    tabIndex={state === "active" ? -1 : 0}
                  >
                    <span className="pd-quote__person">
                      <Avatar src={avatar} name={name} index={index} size={40} />
                      <span className="pd-quote__who">
                        <strong>{name}</strong>
                        <span>Verified Client</span>
                      </span>
                    </span>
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
                    <span className="pd-quote__rating">
                      <StarRow rating={rating} />
                      <span className="pd-quote__score">{rating.toFixed(1)}</span>
                    </span>
                  </button>

                  <div className="pd-quote__body">
                    <div className="pd-quote__body-inner">
                      <div
                        className={`pd-quote__panel ${quote.length <= 80 ? "pd-quote__panel--short" : ""}`}
                      >
                        <blockquote>
                          <p>&ldquo;{quote}&rdquo;</p>
                        </blockquote>
                        <div className="pd-quote__author">
                          <Avatar src={avatar} name={name} index={index} size={44} />
                          <span className="pd-quote__who">
                            <strong>{name}</strong>
                            <span>Verified Client &middot; Review {index + 1} of {count}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </li>
          );
        })}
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
        {`Review ${active + 1} of ${count}`}
      </p>
    </div>
  );
}

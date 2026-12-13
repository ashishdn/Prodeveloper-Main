"use client";

import { useEffect, useRef, useState } from "react";
import { StarRow } from "@/components/home/FeedbackCard";
import { SpotlightArea } from "@/components/Spotlight";
import type { Review } from "@/lib/exprovia-content";
import { getLenis } from "@/lib/smooth-scroll";
import ReviewCard, { ReviewAuthor } from "./ReviewCard";

/**
 * The featured reviews on the home page, in API order. Long reviews are cut
 * to a preview; "Learn more" opens the whole review in a popup that closes
 * on ×, Esc or a click outside, and holds the page still while open.
 */
export default function FeaturedReviewGrid({ reviews }: { reviews: Review[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const current = open === null ? null : reviews[open];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    const lenis = getLenis();
    lenis?.stop();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [open]);

  const show = (index: number) => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setOpen(index);
  };

  return (
    <>
      <SpotlightArea className="pd-rv-featured">
        {reviews.map((review, index) => (
          <ReviewCard key={review.id} review={review} index={index} preview onMore={() => show(index)} />
        ))}
      </SpotlightArea>

      <dialog
        ref={dialogRef}
        className="pd-rv-dialog"
        aria-labelledby="pd-rv-dialog-name"
        onClose={() => {
          setOpen(null);
          opener.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          // A click on the dialog itself (not its panel) is a click on the backdrop.
          if (event.target === event.currentTarget) setOpen(null);
        }}
      >
        {current && open !== null && (
          <div className="pd-rv-dialog__panel">
            <button type="button" className="pd-rv-dialog__close" onClick={() => setOpen(null)} aria-label="Close review">
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M5 5l10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            <figure className="pd-rv-dialog__body">
              <StarRow rating={current.rating} />
              <blockquote className="pd-rv-dialog__quote" data-lenis-prevent>
                <p>{current.quote}</p>
              </blockquote>
              <div id="pd-rv-dialog-name">
                <ReviewAuthor review={current} index={open} />
              </div>
            </figure>
          </div>
        )}
      </dialog>
    </>
  );
}

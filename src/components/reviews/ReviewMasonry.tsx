"use client";

import { useState } from "react";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SpotlightArea } from "@/components/Spotlight";
import type { Review } from "@/lib/exprovia-content";
import ReviewCard from "./ReviewCard";
import { columns } from "./review-utils";

export type ReviewItem = { review: Review; index: number };

/**
 * Cards in columns that still read in API order: dealt round-robin into
 * columns on wide screens; on narrow screens the columns dissolve
 * (display: contents) and every card falls back to its place in the list.
 *
 * With `batch`, only that many show at first and "Show more reviews" adds the
 * next batch. Round-robin keeps every card already shown in its place: new
 * ones only ever join the bottom of the columns.
 */
export default function ReviewMasonry({
  items,
  count,
  size,
  batch,
}: {
  items: ReviewItem[];
  count: 2 | 3;
  size: "md" | "lg";
  batch?: number;
}) {
  const [shown, setShown] = useState(batch ?? items.length);
  const visible = items.slice(0, shown);
  const left = items.length - visible.length;

  return (
    <>
      <SpotlightArea className={`pd-rv-masonry pd-rv-masonry--${count}`}>
        {columns(visible, count).map((column, col) => (
          <div key={col} className="pd-rv-masonry__col">
            {column.map(({ item, index }) => (
              <ReviewCard key={item.review.id} review={item.review} index={item.index} size={size} order={index} />
            ))}
          </div>
        ))}
      </SpotlightArea>

      {batch !== undefined && items.length > batch && (
        <div className="pd-rv-more">
          <p className="pd-rv-more__count" aria-live="polite">
            Showing {visible.length} of {items.length} reviews
          </p>
          {left > 0 && (
            <button
              type="button"
              className="pd-btn pd-btn--dark"
              onClick={() => setShown((value) => Math.min(items.length, value + batch))}
            >
              <span>Show more reviews</span>
              <ButtonIcon direction="down" />
            </button>
          )}
        </div>
      )}
    </>
  );
}

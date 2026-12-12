"use client";

import { useState } from "react";
import type { ServiceCardData } from "@/lib/service-card";
import { ServiceGrid } from "./ServiceGrid";
import { ServiceGridSkeletonCard } from "./ServiceGridSkeleton";
import { ButtonIcon } from "./ButtonIcon";

export default function ServiceGridList({
  services,
  initialCount,
  batchSize = 12,
  cardLinkLabel,
  placeholderCount = 0,
  loadMoreLabel = "Load More Services",
}: {
  services: ServiceCardData[];
  initialCount: number;
  batchSize?: number;
  cardLinkLabel: string;
  placeholderCount?: number;
  loadMoreLabel?: string;
}) {
  const [visibleCount, setVisibleCount] = useState<number | null>(null);
  const displayedCount = visibleCount ?? Math.min(initialCount, services.length);

  return (
    <>
      <div
        id="service-grid"
        className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        {services.slice(0, displayedCount).map((service, index) => (
          <ServiceGrid
            key={service.href}
            service={service}
            index={index}
            cardLinkLabel={cardLinkLabel}
          />
        ))}
        {Array.from({ length: placeholderCount }, (_, index) => (
          <ServiceGridSkeletonCard key={`placeholder-${index}`} />
        ))}
      </div>
      {displayedCount < services.length && (
        <div className="mt-20 text-center">
          <button
            type="button"
            onClick={() =>
              setVisibleCount(Math.min(displayedCount + batchSize, services.length))
            }
            className="pd-btn"
          >
            <span>{loadMoreLabel}</span>
            <ButtonIcon direction="down" />
          </button>
        </div>
      )}
    </>
  );
}

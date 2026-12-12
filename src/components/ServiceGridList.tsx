"use client";

import { useState } from "react";
import { trackSpotlight } from "@/components/Spotlight";
import { isFullStackService, type ServiceCardData } from "@/lib/service-card";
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
  featureFullStack = false,
}: {
  services: ServiceCardData[];
  initialCount: number;
  batchSize?: number;
  cardLinkLabel: string;
  placeholderCount?: number;
  loadMoreLabel?: string;
  /** Home: the Full Stack card gets its own full-width row, last. */
  featureFullStack?: boolean;
}) {
  const [visibleCount, setVisibleCount] = useState<number | null>(null);
  const displayedCount = visibleCount ?? Math.min(initialCount, services.length);
  const shown = services.slice(0, displayedCount);

  const feature = featureFullStack ? shown.find(isFullStackService) : undefined;
  const regular = feature ? shown.filter((service) => service !== feature) : shown;
  // Bento rows of three; a last row of two gets two wider cards, a lone last
  // card the full row. On two columns an odd last card spans both.
  const tail = regular.length % 3;
  const spanClass = (index: number) => {
    const classes: string[] = [];
    if (feature && tail === 2 && index >= regular.length - 2) classes.push("is-wide");
    if (feature && tail === 1 && index === regular.length - 1) classes.push("is-full");
    if (regular.length % 2 === 1 && index === regular.length - 1) classes.push("is-md-wide");
    return classes.join(" ");
  };

  return (
    <>
      <div
        id="service-grid"
        className={`pd-svc-grid${featureFullStack ? " pd-svc-grid--bento" : ""}`}
        onPointerMove={trackSpotlight}
      >
        {regular.map((service, index) => (
          <ServiceGrid
            key={service.href}
            service={service}
            index={index}
            cardLinkLabel={cardLinkLabel}
            className={spanClass(index)}
          />
        ))}
        {feature && (
          <ServiceGrid
            key={feature.href}
            service={feature}
            index={regular.length}
            cardLinkLabel={cardLinkLabel}
            variant="feature"
            className="is-full"
          />
        )}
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

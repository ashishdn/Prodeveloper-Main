import Skeleton from "@/components/Skeleton";
import { serviceDetailLayout } from "@/lib/service-details";

/**
 * Placeholder for the single service page while the service loads: the hero
 * (copy + panel), What's included and the process, in the same boxes as the
 * real sections so nothing jumps when they arrive.
 */
export default function ServiceDetailSkeleton() {
  return (
    <>
      <section
        role="status"
        aria-label="Loading service details"
        aria-busy="true"
        className="hero-bg pd-svd-hero"
      >
        <div className="pd-svd-hero__inner">
          <div className="pd-svd-hero__copy">
            <Skeleton tone="dark" className="h-4 w-56" />
            <span className="pd-eyebrow pd-svd-hero__eyebrow">
              <span className="pd-eyebrow__dot" aria-hidden="true" />
              {serviceDetailLayout.hero.badge}
            </span>
            <Skeleton tone="dark" className="h-14 w-full max-w-xl lg:h-16" />
            <Skeleton tone="dark" className="mt-3 h-14 w-3/5 lg:h-16" />
            <div className="mt-7 space-y-3">
              <Skeleton tone="dark" className="h-4 w-full max-w-xl" />
              <Skeleton tone="dark" className="h-4 w-5/6 max-w-lg" />
            </div>
            <div className="pd-svd-hero__actions">
              <Skeleton tone="dark" className="h-[54px] w-56 rounded-full" />
              <Skeleton tone="dark" className="h-[54px] w-48 rounded-full" />
            </div>
          </div>
          <div className="pd-svd-panel">
            <div className="pd-svd-panel__top">
              <Skeleton tone="dark" className="size-16 rounded-2xl" />
              <div className="flex-1 space-y-2">
                <Skeleton tone="dark" className="h-3 w-24" />
                <Skeleton tone="dark" className="h-5 w-3/4" />
              </div>
            </div>
            <div className="pd-svd-panel__list">
              {Array.from({ length: 4 }, (_, index) => (
                <Skeleton key={index} tone="dark" className="h-14 w-full rounded-2xl" />
              ))}
            </div>
            <Skeleton tone="dark" className="mt-6 h-16 w-full rounded-2xl" />
          </div>
        </div>
        <div className="pd-svd-jump" aria-hidden="true">
          <div className="flex flex-wrap gap-2">
            {["w-24", "w-28", "w-24", "w-32", "w-28", "w-20"].map((width, index) => (
              <Skeleton key={index} tone="dark" className={`h-[38px] rounded-full ${width}`} />
            ))}
          </div>
        </div>
      </section>

      <section aria-hidden="true" className="pd-surface pd-surface--white pd-svd-included">
        <div className="pd-svd-included__layout">
          <div className="pd-svd-included__aside space-y-4">
            <Skeleton className="h-7 w-40 rounded-full" />
            <Skeleton className="h-12 w-4/5" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <div className="pd-svd-included__grid">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="pd-svd-pillar">
                <Skeleton className="size-14 rounded-2xl" />
                <Skeleton className="mt-8 h-3 w-16" />
                <Skeleton className="mt-3 h-6 w-3/4" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

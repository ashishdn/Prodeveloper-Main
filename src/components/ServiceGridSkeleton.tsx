import Skeleton from "./Skeleton";

// Placeholder with the shape of the dark service card (ServiceGrid.tsx).
export function ServiceGridSkeletonCard() {
  return (
    <div aria-hidden="true" className="pd-svc pd-svc--skeleton">
      <div className="pd-svc__head">
        <Skeleton tone="dark" className="size-15 rounded-2xl" />
        <Skeleton tone="dark" className="h-10 w-14" />
      </div>
      <div className="space-y-2">
        <Skeleton tone="dark" className="h-6 w-full" />
        <Skeleton tone="dark" className="h-6 w-2/3" />
      </div>
      <div className="mt-5 space-y-2.5">
        <Skeleton tone="dark" className="h-3.5 w-full" />
        <Skeleton tone="dark" className="h-3.5 w-full" />
        <Skeleton tone="dark" className="h-3.5 w-4/5" />
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2.5">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} tone="dark" className="h-18 rounded-2xl" />
        ))}
      </div>
      <Skeleton tone="dark" className="mt-7 h-10 w-full rounded-full" />
      <Skeleton tone="dark" className="mt-4 h-28 w-full rounded-2xl" />
      <div className="mt-auto flex items-center gap-4 pt-6">
        <Skeleton tone="dark" className="h-11 w-44 rounded-full" />
        <Skeleton tone="dark" className="h-4 w-28" />
      </div>
    </div>
  );
}

export default function ServiceGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      id="service-grid"
      role="status"
      aria-label="Loading services"
      aria-busy="true"
      className="pd-svc-grid"
    >
      {Array.from({ length: count }, (_, index) => (
        <ServiceGridSkeletonCard key={index} />
      ))}
    </div>
  );
}

import Skeleton from "@/components/Skeleton";

const skeletonLineCounts = [4, 5, 7, 6, 2, 4, 4, 5, 2];

export function FeedbackCardSkeleton({ lines = 5 }: { lines?: number }) {
  return (
    <div aria-hidden="true" className="feedback-item pd-review pd-review--skeleton">
      <div className="pd-review__top">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="size-8 rounded-full" />
      </div>
      <div className="space-y-2.5 pt-5">
        {Array.from({ length: lines }, (_, line) => (
          <Skeleton
            key={line}
            className={`h-3.5 ${line === lines - 1 ? "w-2/3" : "w-full"}`}
          />
        ))}
      </div>
      <div className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-5">
        <Skeleton className="size-11 shrink-0 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3.5 w-full max-w-32" />
          <Skeleton className="h-2.5 w-24" />
        </div>
      </div>
    </div>
  );
}

export default function FeedbackSkeleton({ count = 9 }: { count?: number } = {}) {
  return (
    <div
      role="status"
      aria-label="Loading client feedback"
      aria-busy="true"
      className="columns-1 gap-6 md:columns-2 lg:columns-3"
    >
      {Array.from({ length: count }, (_, index) => (
        <FeedbackCardSkeleton
          key={index}
          lines={skeletonLineCounts[index % skeletonLineCounts.length]}
        />
      ))}
    </div>
  );
}

type Tone = "light" | "dark";

function StackRowSkeleton({ tone }: { tone: Tone }) {
  return (
    <div className="pd-quote__head">
      <div className="flex items-center gap-3">
        <Skeleton tone={tone} className="size-10 shrink-0 rounded-full" />
        <div className="space-y-2">
          <Skeleton tone={tone} className="h-3.5 w-28" />
          <Skeleton tone={tone} className="h-2.5 w-20" />
        </div>
      </div>
      <Skeleton tone={tone} className="h-3.5 w-24" />
    </div>
  );
}

/** Placeholder with the same shape as the home review stack. */
export function ReviewStackSkeleton({ tone = "light" }: { tone?: Tone }) {
  return (
    <div role="status" aria-label="Loading client reviews" aria-busy="true" className="pd-stack">
      <div className="pd-stack__list">
        <div className="pd-stack__item" data-state="near">
          <div className="pd-quote">
            <StackRowSkeleton tone={tone} />
          </div>
        </div>
        <div className="pd-stack__item" data-state="active">
          <div className="pd-quote">
            <StackRowSkeleton tone={tone} />
            <div className="pd-quote__panel">
              <div className="space-y-3">
                <Skeleton tone={tone} className="h-5 w-full" />
                <Skeleton tone={tone} className="h-5 w-full" />
                <Skeleton tone={tone} className="h-5 w-3/4" />
              </div>
              <div className="pd-quote__author">
                <Skeleton tone={tone} className="size-11 shrink-0 rounded-full" />
                <div className="space-y-2">
                  <Skeleton tone={tone} className="h-3.5 w-32" />
                  <Skeleton tone={tone} className="h-2.5 w-24" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="pd-stack__item" data-state="near">
          <div className="pd-quote">
            <StackRowSkeleton tone={tone} />
          </div>
        </div>
      </div>
      <div className="pd-stack__nav" aria-hidden="true">
        <Skeleton tone={tone} className="size-12 rounded-full" />
        <Skeleton tone={tone} className="size-12 rounded-full" />
      </div>
    </div>
  );
}

export function FeedbackSummarySkeleton({ tone = "light" }: { tone?: Tone }) {
  return (
    <div
      role="status"
      aria-label="Loading feedback rating"
      aria-busy="true"
      className="pd-rating-card"
    >
      <Skeleton tone={tone} className="h-12 w-16" />
      <div className="space-y-2">
        <Skeleton tone={tone} className="h-3.5 w-24" />
        <Skeleton tone={tone} className="h-3 w-36" />
        <Skeleton tone={tone} className="h-2.5 w-28" />
      </div>
    </div>
  );
}

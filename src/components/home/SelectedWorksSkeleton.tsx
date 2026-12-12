import Skeleton from "@/components/Skeleton";

export default function SelectedWorksSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading selected works"
      aria-busy="true"
      className="grid grid-cols-1 gap-8 md:grid-cols-2"
    >
      {Array.from({ length: 4 }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="flex flex-col rounded-[26px] border border-white/10 bg-white/5 p-3"
        >
          <Skeleton tone="dark" className="aspect-[16/11] w-full rounded-[18px]" />
          <div className="space-y-3 px-2.5 pb-2 pt-6">
            <Skeleton tone="dark" className="h-3 w-40" />
            <Skeleton tone="dark" className="h-7 w-2/3" />
            <Skeleton tone="dark" className="h-4 w-full" />
            <Skeleton tone="dark" className="h-4 w-4/5" />
            <div className="flex flex-wrap gap-2 pt-2">
              <Skeleton tone="dark" className="h-8 w-24 rounded-full" />
              <Skeleton tone="dark" className="h-8 w-20 rounded-full" />
              <Skeleton tone="dark" className="h-8 w-28 rounded-full" />
            </div>
            <Skeleton tone="dark" className="mt-3 h-11.5 w-44 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

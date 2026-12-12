export function ShowcaseCardSkeleton() {
  return (
    <div className="animate-pulse rounded-[26px] border border-slate-200 bg-white p-3">
      <div className="aspect-[16/11] rounded-[18px] bg-slate-100" />
      <div className="space-y-3 px-2.5 pb-2 pt-6">
        <div className="h-3 w-36 rounded bg-slate-100" />
        <div className="h-7 w-2/3 rounded-lg bg-slate-100" />
        <div className="h-4 w-full rounded bg-slate-100" />
        <div className="h-4 w-4/5 rounded bg-slate-100" />
        <div className="flex gap-2 pt-2">
          <div className="h-8 w-24 rounded-full bg-slate-100" />
          <div className="h-8 w-20 rounded-full bg-slate-100" />
        </div>
        <div className="mt-3 h-11.5 w-40 rounded-full bg-slate-100" />
      </div>
    </div>
  );
}

export default function ShowcaseGallerySkeleton() {
  return (
    <section className="relative w-full bg-white px-4 py-16 md:py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-14 flex flex-col items-center text-center md:mb-20">
          <div className="h-8 w-32 animate-pulse rounded-full bg-slate-100" />
          <div className="mt-5 h-12 w-full max-w-md animate-pulse rounded-2xl bg-slate-100" />
          <div className="mt-5 h-5 w-full max-w-xl animate-pulse rounded-lg bg-slate-100" />
        </div>

        <div className="flex flex-col gap-12 lg:flex-row">
          <aside className="hidden w-full lg:block lg:w-1/4">
            <div className="space-y-5 rounded-[2.5rem] border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50">
              <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
              <div className="h-14 animate-pulse rounded-2xl bg-slate-100" />
              <div className="h-14 animate-pulse rounded-2xl bg-slate-100" />
              <div className="h-14 animate-pulse rounded-2xl bg-slate-100" />
            </div>
          </aside>
          <div className="w-full min-w-0 lg:w-3/4">
            <div className="mb-12 flex justify-end border-b border-slate-100 pb-6">
              <div className="h-12 w-52 animate-pulse rounded-2xl bg-slate-100" />
            </div>
            <div className="grid min-h-[500px] grid-cols-1 gap-8 md:grid-cols-2 2xl:grid-cols-3">
              {Array.from({ length: 10 }, (_, index) => (
                <ShowcaseCardSkeleton key={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

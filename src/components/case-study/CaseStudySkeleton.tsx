// Loading state for /project-showcase/[slug]: the dark hero and the browser
// window outline, so the page keeps its shape while the project loads.
export default function CaseStudySkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading project">
      <section className="hero-bg pd-case-hero px-6 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="relative mx-auto max-w-7xl">
          <span className="pd-case-skel pd-case-skel--dark block h-4 w-64" />
          <div className="pd-case-hero__grid">
            <div>
              <span className="pd-case-skel pd-case-skel--dark block h-8 w-48 rounded-full" />
              <span className="pd-case-skel pd-case-skel--dark mt-7 block h-14 w-full max-w-xl" />
              <span className="pd-case-skel pd-case-skel--dark mt-6 block h-5 w-full max-w-lg" />
              <span className="pd-case-skel pd-case-skel--dark mt-3 block h-5 w-2/3 max-w-md" />
              <span className="mt-10 flex flex-wrap gap-4">
                <span className="pd-case-skel pd-case-skel--dark block h-[54px] w-48 rounded-full" />
                <span className="pd-case-skel pd-case-skel--dark block h-[54px] w-56 rounded-full" />
              </span>
            </div>
            <span className="pd-case-skel pd-case-skel--dark block h-80 rounded-3xl" />
          </div>
        </div>
      </section>
      <section className="pd-surface pd-surface--soft px-6 py-20 md:py-28">
        <div className="relative mx-auto max-w-4xl">
          <span className="pd-case-skel mx-auto block h-8 w-40 rounded-full" />
          <span className="pd-case-skel mx-auto mt-6 block h-12 w-full max-w-md" />
          <span className="pd-case-skel mt-14 block h-[560px] rounded-3xl" />
        </div>
      </section>
    </div>
  );
}

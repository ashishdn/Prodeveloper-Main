// Loading state for /work: the same frame as WorkExplorer, with grey blocks.
export default function WorkExplorerSkeleton() {
  return (
    <section className="pd-surface pd-surface--soft pd-work px-4 py-16 sm:px-6 md:py-24" aria-busy="true">
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-work-toolbar">
          <span className="pd-work-skel" style={{ height: 52, flex: 1 }} />
        </div>
        <div className="pd-work-layout">
          <aside className="pd-work-sidebar">
            <div className="pd-work-panel">
              {Array.from({ length: 8 }, (_, index) => (
                <span key={index} className="pd-work-skel" style={{ height: 36, marginBottom: 6 }} />
              ))}
            </div>
          </aside>
          <div className="pd-work-grid">
            {Array.from({ length: 4 }, (_, index) => (
              <span key={index} className="pd-work-skel" style={{ aspectRatio: "4 / 4.4" }} />
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">Loading projects…</span>
    </section>
  );
}

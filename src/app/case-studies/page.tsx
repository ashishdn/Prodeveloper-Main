import type { Metadata } from "next";
import { Suspense } from "react";
import Skeleton from "@/components/Skeleton";
import CaseStudiesHero from "@/components/case-studies/CaseStudiesHero";
import CaseStudyCards, { CaseStudyPhasesIntro } from "@/components/case-studies/CaseStudyCards";
import { findCaseStudyCardsDetailed } from "@/lib/exprovia-api";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Projects in detail: the problem, the engineering decisions, the build and the results, phase by phase.",
  alternates: { canonical: "/case-studies/" },
};

// Case studies from the Exprovia API (cached, see src/lib/exprovia-api.ts):
// Hero (dark) > case study cards (white) > the six phases of a story (soft).
/** Card-sized placeholders while the case studies load, so nothing jumps when they arrive. */
const cardsFallback = (
  <section className="pd-surface pd-surface--white pd-sp-section" aria-busy="true" aria-label="Loading case studies">
    <div className="pd-sp-wrap">
      <div className="pd-cs2-head">
        <div className="space-y-4">
          <Skeleton className="h-8 w-44 rounded-full" />
          <Skeleton className="h-12 w-full max-w-md" />
        </div>
      </div>
      <ul className="pd-cs2-grid" aria-hidden="true">
        {[0, 1, 2].map((index) => (
          <li key={index} className="pd-cs2-card">
            <Skeleton className="aspect-[16/12] w-full rounded-[18px]" />
            <div className="space-y-3 p-3 pt-5">
              <Skeleton className="h-3 w-40" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="mt-6 h-12 w-full" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

async function CaseStudies() {
  return <CaseStudyCards studies={await findCaseStudyCardsDetailed()} />;
}

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />
      <Suspense fallback={cardsFallback}>
        <CaseStudies />
      </Suspense>
      <CaseStudyPhasesIntro />
    </>
  );
}

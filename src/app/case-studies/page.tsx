import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import CaseStudyCards from "@/components/case-studies/CaseStudyCards";
import { findCaseStudies } from "@/lib/exprovia-api";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Projects in detail: the challenge, the solution that was built and the results.",
  alternates: { canonical: "/case-studies/" },
};

const hero = (
  <PageHero
    badge="Case Studies"
    title="Real projects,"
    outline="In Detail."
    description="The challenge behind each project, the solution that was built and what it changed for the business."
  />
);

// Case studies from the Exprovia API (cached, see src/lib/exprovia-api.ts):
// Hero (dark) > case study cards (white).
async function CaseStudies() {
  return <CaseStudyCards studies={await findCaseStudies()} />;
}

export default function CaseStudiesPage() {
  return (
    <>
      {hero}
      <Suspense fallback={<section className="pd-surface pd-surface--white pd-sp-section" aria-busy="true" />}>
        <CaseStudies />
      </Suspense>
    </>
  );
}

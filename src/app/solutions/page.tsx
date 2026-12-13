import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import SolutionsIndex from "@/components/solutions/SolutionsIndex";
import { findSolutionGroups } from "@/lib/exprovia-api";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "AI solutions by industry and by business goal: the problems each one solves, what is built and how it is delivered.",
  alternates: { canonical: "/solutions/" },
};

// Solutions from the Exprovia API (cached, see src/lib/exprovia-api.ts):
// Hero (dark) > group links (white) > one section per group (white / soft)
// > Contact (dark).
async function Solutions() {
  const groups = await findSolutionGroups();
  const total = groups.reduce((sum, group) => sum + group.solutions.length, 0);
  return (
    <>
      <PageHero
        badge="Solutions"
        title="Solutions for your"
        outline="Industry and Goals."
        description="Choose your industry or the result you are after to see the problems we solve, what we build and how we deliver it."
        stats={[
          ...groups.slice(0, 3).map((group) => ({ value: group.solutions.length, label: group.label || group.title })),
          ...(total ? [{ value: total, label: "Solutions in all" }] : []),
        ]}
      />
      <SolutionsIndex groups={groups} />
    </>
  );
}

function SolutionsFallback() {
  return (
    <>
      <PageHero
        badge="Solutions"
        title="Solutions for your"
        outline="Industry and Goals."
        description="Choose your industry or the result you are after to see the problems we solve, what we build and how we deliver it."
      />
      <section className="pd-surface pd-surface--white pd-sp-section" aria-busy="true" />
    </>
  );
}

export default function SolutionsPage() {
  return (
    <Suspense fallback={<SolutionsFallback />}>
      <Solutions />
    </Suspense>
  );
}

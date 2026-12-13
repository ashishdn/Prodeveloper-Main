import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import InsightCards from "@/components/insights/InsightCards";
import { findInsights } from "@/lib/exprovia-api";

export const metadata: Metadata = {
  title: "Insights",
  description: "Articles and practical notes on AI, automation and web development.",
  alternates: { canonical: "/insights/" },
};

const hero = (
  <PageHero
    badge="Insights"
    title="Ideas, guides and"
    outline="Practical Notes."
    description="Articles on AI, automation and web development, written to help you plan your next project."
  />
);

// Articles from the Exprovia API (cached, see src/lib/exprovia-api.ts):
// Hero (dark) > articles (white) > Contact (dark).
async function Insights() {
  return <InsightCards insights={await findInsights()} />;
}

export default function InsightsPage() {
  return (
    <>
      {hero}
      <Suspense fallback={<section className="pd-surface pd-surface--white pd-sp-section" aria-busy="true" />}>
        <Insights />
      </Suspense>
    </>
  );
}

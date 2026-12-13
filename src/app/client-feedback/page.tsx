import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import AllReviews, { AllReviewsSkeleton } from "@/components/reviews/AllReviews";
import { formatAverage } from "@/components/reviews/review-utils";
import { findReviewSummary } from "@/lib/exprovia-api";

export const metadata: Metadata = {
  title: "Client Feedback",
  description:
    "Read client feedback and stories from businesses that have grown with Prodeveloper.",
  alternates: { canonical: "/client-feedback/" },
};

/** The live average from the reviews API (the earlier 4.9 when it is unavailable). */
async function AverageRating() {
  const summary = await findReviewSummary();
  return summary ? formatAverage(summary.average) : "4.9";
}

export default function ClientFeedbackPage() {
  return (
    <>
      <PageHero
        badge="Voice of My Clients"
        title="Real Impact,"
        highlight="Measured"
        subtitle="by"
        outline="Client Growth."
        description="I don't just deliver projects; I deliver results that boost business performance. Join a community of successful partners who have experienced up to a 250% growth boost through precision engineering."
        stats={[
          { value: "260+", label: "Global Clients" },
          {
            value: (
              <>
                {/* Same width while the figure streams in, so nothing shifts. */}
                <Suspense fallback={<span className="invisible">0.0</span>}>
                  <AverageRating />
                </Suspense>
                /5
              </>
            ),
            label: "Average Rating",
          },
          { value: "99%", label: "Retention Rate" },
          { value: "250%", label: "Growth Boost" },
        ]}
      />
      {/* Every live review from the Exprovia API, featured ones first. */}
      <Suspense fallback={<AllReviewsSkeleton />}>
        <AllReviews />
      </Suspense>
    </>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import AllReviews, { AllReviewsSkeleton } from "@/components/reviews/AllReviews";
import { RatingScore } from "@/components/reviews/LiveRating";
import { plus, siteStats } from "@/data/site-stats";

export const metadata: Metadata = {
  title: "Client Feedback",
  description:
    "Read client feedback and stories from businesses that have grown with Prodeveloper.",
  alternates: { canonical: "/client-feedback/" },
};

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
          { value: plus(siteStats.clients), label: "Global Clients" },
          {
            value: (
              <>
                <RatingScore />
                /5
              </>
            ),
            label: "Average Rating",
          },
          { value: "99%", label: "Retention Rate" },
          { value: "250%", label: "Growth Boost" },
        ]}
      />
      {/* Every live review from the Exprovia API, 20 at first, then 10 per "Load more". */}
      <Suspense fallback={<AllReviewsSkeleton />}>
        <AllReviews />
      </Suspense>
    </>
  );
}

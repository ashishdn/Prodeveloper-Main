import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import type { FeedbackResponse } from "@/services/feedback";
import { FeedbackSummarySkeleton, ReviewStackSkeleton } from "./FeedbackSkeleton";
import RatingSummary from "./RatingSummary";
import ReviewStack from "./ReviewStack";

function AllStoriesLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/client-feedback" className={`pd-btn ${className}`}>
      <span>Read All Client Stories</span>
      <ButtonIcon />
    </Link>
  );
}

export default function TestimonialsSection({
  initialData,
  tone = "dark",
}: {
  initialData: { items: FeedbackResponse[]; total: number };
  /** dark: glass cards on the dark surface (home). light: white surface with the light cards (services page). */
  tone?: "dark" | "light";
}) {
  const dark = tone === "dark";
  const ratings = initialData.items
    .map((item) => Number(item.rating))
    .filter((rating) => Number.isFinite(rating) && rating > 0 && rating <= 5);
  const average = ratings.length
    ? (ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length).toFixed(1)
    : null;
  const avatars = initialData.items
    .map((item) => item._embedded?.["wp:featuredmedia"]?.[0]?.source_url)
    .filter((src): src is string => Boolean(src));

  return (
    <section
      id="reviews"
      className={`pd_reveal pd-surface ${dark ? "pd-surface--dark pd-reviews-dark" : "pd-surface--white"} px-6 py-20 md:py-28 lg:py-32`}
    >
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="flex flex-col items-start gap-8">
          <SectionHeading
            align="left"
            tone={dark ? "dark" : "light"}
            eyebrow="Testimonials"
            title="Loved by"
            accent="Clients"
            description="Honest words from founders, marketers and teams I've designed and built websites for."
          />

          {average ? (
            <RatingSummary
              average={average}
              title="Recent client rating"
              meta={`Latest ${initialData.items.length} of ${initialData.total} reviews`}
              avatars={avatars}
            />
          ) : (
            <FeedbackSummarySkeleton tone={tone} />
          )}

          <AllStoriesLink className="max-lg:hidden" />
        </div>

        {initialData.items.length ? (
          <ReviewStack items={initialData.items} defaultRating={5} />
        ) : (
          <ReviewStackSkeleton tone={tone} />
        )}

        <div className="text-center lg:hidden">
          <AllStoriesLink />
        </div>
      </div>
    </section>
  );
}

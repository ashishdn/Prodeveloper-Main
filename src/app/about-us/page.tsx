import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import AboutSection from "@/components/home/AboutSection";
import TechStackSection from "@/components/home/TechStackSection";
import MissionVision from "@/components/home/MissionVision";
import BrowserCachedHomeData from "@/components/home/BrowserCachedHomeData";
import HomeReviews, { HomeReviewsSkeleton } from "@/components/reviews/HomeReviews";
import HomeFaq from "@/components/home/HomeFaq";
import WhyChooseUs from "@/components/about/WhyChooseUs";

export const metadata: Metadata = {
  title: { absolute: "About Me – Prodeveloper_2" },
  description: "",
  alternates: { canonical: "/about-us/" },
};

// Section order and background rhythm, top to bottom:
// Hero (dark) > About me + stats (soft) > Tech stack (white)
// > Why partners trust me (dark) > Mission & vision (soft)
// > Testimonials (white) > FAQ (soft) > Footer (dark).
// The numbers live in the About block (they count up), so the hero has none.
export default function AboutUsPage() {
  return (
    <>
      <PageHero
        badge="The Story Behind The Code"
        title="Driven by"
        highlight="Logic"
        titleSuffix=","
        subtitle="Defined by"
        outline="Performance."
        description="I craft high-end digital experiences where sophisticated development meets intuitive design. Every project is built to scale, ensuring your business stays ahead of the curve."
      />
      <AboutSection variant="page" />
      <TechStackSection />
      <WhyChooseUs />
      <MissionVision />
      <BrowserCachedHomeData
        showServices={false}
        showProjects={false}
        feedback={
          <Suspense fallback={<HomeReviewsSkeleton tone="light" />}>
            <HomeReviews tone="light" />
          </Suspense>
        }
      />
      <HomeFaq />
    </>
  );
}

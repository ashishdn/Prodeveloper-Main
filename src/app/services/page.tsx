import PageHero from "@/components/PageHero";
import { Suspense } from "react";
import ApiServicesSection, { ApiServicesSkeleton } from "@/components/services/categories/ApiServicesSection";
import type { Metadata } from "next";
import BrowserCachedHomeData from "@/components/home/BrowserCachedHomeData";
import HomeReviews, { HomeReviewsSkeleton } from "@/components/reviews/HomeReviews";
import IndustriesWeServe from "@/components/services/IndustriesWeServe";
import ProcessSection from "@/components/home/ProcessSection";
import HomeFaq from "@/components/home/HomeFaq";

export const metadata: Metadata = {
  title: "Services",
  description: "",
  alternates: { canonical: "/services/" },
};

// Section order and background rhythm, top to bottom:
// Hero (dark) > Service categories (white) > Process (soft)
// > Industries (dark) > Testimonials (white) > FAQ (soft) > Footer (dark).
export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="My Expert Solutions"
        title="High-End"
        highlight="Services"
        subtitle="Crafted for"
        outline="Market Leadership."
        description="I deliver industrial-grade development and strategic design to transform your vision into a scalable, high-performance digital product. Built for those who don't settle for average."
        statsVariant="features"
        stats={[
          { value: "Build", label: "Custom Full-Stack Web Applications" },
          { value: "Design", label: "High-End UI/UX Strategy & Layouts" },
          { value: "Grow", label: "SEO & Conversion-Rate Optimization" },
          {
            value: "Solve",
            label: "API Integrations, Performance Debugging & Problem Solving",
          },
        ]}
      />
      {/* Service categories from the Exprovia API: each card opens its
          category page, and from there every single service. */}
      <Suspense fallback={<ApiServicesSkeleton count={4} />}>
        <ApiServicesSection />
      </Suspense>
      <ProcessSection />
      <IndustriesWeServe />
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

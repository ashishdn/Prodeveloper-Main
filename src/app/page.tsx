import type { Metadata } from "next";
import { Suspense } from "react";
import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import BrowserCachedHomeData from "@/components/home/BrowserCachedHomeData";
import ProcessSection from "@/components/home/ProcessSection";
import TechStackSection from "@/components/home/TechStackSection";
import HomeFaq from "@/components/home/HomeFaq";
import ContactSection from "@/components/home/ContactSection";
import ApiServicesSection, { ApiServicesSkeleton } from "@/components/services/categories/ApiServicesSection";
import serviceData from "@/data/services.json";

export const metadata: Metadata = { title: { absolute: "Prodeveloper_2" } };

// Section order and background rhythm (dark / light), top to bottom:
// Hero (dark) > About + Stats (soft) > Services (light) > Selected Works (dark)
// > Process (soft) > Testimonials (white) > Tech Stack (white)
// > FAQ (soft) > Contact (dark).
export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <BrowserCachedHomeData
        services={
          // The featured service categories from the Exprovia API.
          <Suspense fallback={<ApiServicesSkeleton count={1} viewAll={serviceData.home.viewAll} />}>
            <ApiServicesSection featured viewAll={serviceData.home.viewAll} />
          </Suspense>
        }
        afterProjects={<ProcessSection />}
      />
      <TechStackSection />
      <HomeFaq />
      <ContactSection />
    </>
  );
}

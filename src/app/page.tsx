import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import MissionVision from "@/components/home/MissionVision";
import BrowserCachedHomeData from "@/components/home/BrowserCachedHomeData";
import ProcessSection from "@/components/home/ProcessSection";
import AboutSection from "@/components/home/AboutSection";
import TechStackSection from "@/components/home/TechStackSection";
import HomeFaq from "@/components/home/HomeFaq";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = { title: { absolute: "Prodeveloper_2" } };

// Section order and background rhythm (dark / light), top to bottom:
// Hero (dark) > Mission & Vision (soft) > Services (light) > Selected Works (dark)
// > Process (soft) > Testimonials (white) > About + Stats (dark) > Tech Stack (white)
// > FAQ (soft) > Contact (dark, runs into the dark footer).
export default function Home() {
  return (
    <>
      <Hero />
      <MissionVision />
      <BrowserCachedHomeData afterProjects={<ProcessSection />} />
      <AboutSection />
      <TechStackSection />
      <HomeFaq />
      <ContactSection />
    </>
  );
}

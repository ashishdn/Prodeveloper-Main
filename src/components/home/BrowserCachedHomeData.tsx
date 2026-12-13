"use client";

import { useEffect, useState, type ReactNode } from "react";
import ServicesSection from "@/components/ServicesSection";
import SelectedWorks from "@/components/home/SelectedWorks";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import serviceData from "@/data/services.json";
import { isHomePageData, type HomePageData } from "@/lib/home-data";
import { readCachedPages, writeCachedPage } from "@/lib/indexed-page-cache";

const cacheScope = "home-featured-v5";
let pendingRequest: Promise<HomePageData> | undefined;

function fetchHomePageData() {
  if (pendingRequest) return pendingRequest;

  pendingRequest = fetch("/api/home", {
    method: "GET",
    cache: "no-store",
    headers: { Accept: "application/json" },
  })
    .then(async (response) => {
      if (!response.ok) throw new Error("Homepage data request failed");
      const data: unknown = await response.json();
      if (!isHomePageData(data)) throw new Error("Homepage data response was invalid");
      return data;
    })
    .finally(() => {
      pendingRequest = undefined;
    });

  return pendingRequest;
}

export default function BrowserCachedHomeData({
  showServices = true,
  showProjects = true,
  showFeedback = true,
  services,
  afterProjects,
  feedback,
  feedbackTone,
}: {
  showServices?: boolean;
  showProjects?: boolean;
  showFeedback?: boolean;
  /** Rendered in place of the built-in services section (the home page passes the API categories). */
  services?: ReactNode;
  /** Rendered between the projects and the testimonials (the home page puts its process section here). */
  afterProjects?: ReactNode;
  /** Rendered in place of the built-in testimonials (the API reviews). */
  feedback?: ReactNode;
  /** Surface of the testimonials (dark by default). */
  feedbackTone?: "dark" | "light";
} = {}) {
  const [data, setData] = useState<HomePageData | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      const cachedPages = await readCachedPages<HomePageData>(cacheScope, isHomePageData);
      const cached = cachedPages.find((entry) => entry.page === 1);

      if (cached) {
        if (active) setData(cached.data);
        return;
      }

      try {
        const freshData = await fetchHomePageData();
        void writeCachedPage(cacheScope, 1, freshData, Date.now());
        if (active) setData(freshData);
      } catch {
        // Keep the section skeletons visible when both the cache and API are unavailable.
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {services}
      {showServices && !services && (
        <ServicesSection
          initialServices={data?.services ?? []}
          source="featured"
          useCachedData={false}
          viewAll={serviceData.home.viewAll}
        />
      )}
      {showProjects && <SelectedWorks projects={data?.projects ?? []} />}
      {afterProjects}
      {showFeedback && feedback}
      {showFeedback && !feedback && (
        <TestimonialsSection
          initialData={data?.feedback ?? { items: [], total: 0 }}
          tone={feedbackTone}
        />
      )}
    </>
  );
}

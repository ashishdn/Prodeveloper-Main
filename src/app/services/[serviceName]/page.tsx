import type { Metadata } from "next";
import { Suspense } from "react";
import BrowserCachedServiceDetail from "@/components/services/BrowserCachedServiceDetail";
import ServiceHeroSkeleton from "@/components/services/ServiceHeroSkeleton";
import { ServiceProcessSkeleton } from "@/components/services/ServiceProcess";
import SelectedWorksSkeleton from "@/components/home/SelectedWorksSkeleton";
import { FeedbackSummarySkeleton, ReviewStackSkeleton } from "@/components/home/FeedbackSkeleton";
import BrowserCachedHomeData from "@/components/home/BrowserCachedHomeData";
import { getServicePath } from "@/lib/service-details";

type ServicePageProps = {
  params: Promise<{ serviceName: string }>;
};

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { serviceName } = await params;
  const title = serviceName
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => {
      if (part.toLowerCase() === "wordpress") return "WordPress";
      if (part.toLowerCase() === "seo") return "SEO";
      return part[0].toUpperCase() + part.slice(1);
    })
    .join(" ");

  return {
    title,
    description: `Explore our ${title.toLowerCase()} service.`,
    alternates: { canonical: getServicePath(serviceName) },
  };
}

async function ServiceDetails({ params }: ServicePageProps) {
  const { serviceName } = await params;
  return <>
    <BrowserCachedServiceDetail slug={serviceName} />
    <BrowserCachedHomeData showServices={false} />
  </>;
}

export default function ServiceDetailsPage({ params }: ServicePageProps) {
  return (
    <Suspense
      fallback={
        <>
          <ServiceHeroSkeleton />
          <ServiceProcessSkeleton />
          <SelectedWorksSkeleton />
          <section className="pd-reviews px-6 py-20 md:py-28 lg:py-32">
            <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
              <FeedbackSummarySkeleton />
              <ReviewStackSkeleton />
            </div>
          </section>
        </>
      }
    >
      <ServiceDetails params={params} />
    </Suspense>
  );
}

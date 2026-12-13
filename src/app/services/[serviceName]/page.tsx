import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ServiceDetailSkeleton from "@/components/services/ServiceDetailSkeleton";
import ApiServicePage from "@/components/services/page/ApiServicePage";
import { findRelatedServices, findServicePage } from "@/lib/exprovia-api";

type ServicePageProps = {
  params: Promise<{ serviceName: string }>;
};

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { serviceName } = await params;
  const page = await findServicePage(serviceName);
  if (!page) return { title: "Service not found" };

  return {
    title: page.title,
    description: page.description || `Explore my ${page.title.toLowerCase()} service.`,
    alternates: { canonical: `/services/${serviceName}/` },
  };
}

// Only services the Exprovia API knows (src/lib/exprovia-api.ts) have a page;
// any other slug is a 404.
async function ServiceDetails({ params }: ServicePageProps) {
  const { serviceName } = await params;
  const page = await findServicePage(serviceName);
  if (!page) notFound();
  return <ApiServicePage page={page} related={await findRelatedServices(serviceName)} />;
}

export default function ServiceDetailsPage({ params }: ServicePageProps) {
  return (
    <Suspense fallback={<ServiceDetailSkeleton />}>
      <ServiceDetails params={params} />
    </Suspense>
  );
}

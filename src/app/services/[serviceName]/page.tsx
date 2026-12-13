import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ServiceDetailSkeleton from "@/components/services/ServiceDetailSkeleton";
import ServiceCategoryPage from "@/components/services/categories/ServiceCategoryPage";
import ApiServicePage from "@/components/services/page/ApiServicePage";
import {
  findRelatedServices,
  findServiceCategories,
  findServiceCategory,
  findServicePage,
} from "@/lib/exprovia-api";

type ServicePageProps = {
  params: Promise<{ serviceName: string }>;
};

// /services/<slug>/ is a service page or a service category page (the API
// never uses one slug for both); anything else is a 404. Both lookups run
// together and are cached.
async function lookup(slug: string) {
  const [page, category] = await Promise.all([findServicePage(slug), findServiceCategory(slug)]);
  return { page, category: page ? null : category };
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { serviceName } = await params;
  const { page, category } = await lookup(serviceName);
  const canonical = `/services/${serviceName}/`;
  if (page) {
    return {
      title: page.title,
      description: page.description || `Explore my ${page.title.toLowerCase()} service.`,
      alternates: { canonical },
    };
  }
  if (category) {
    return {
      title: `${category.name} Services`,
      description: (category.tagline ? `${category.tagline} ` : "") + category.summary.slice(0, 120),
      alternates: { canonical },
    };
  }
  return { title: "Service not found" };
}

async function ServiceDetails({ params }: ServicePageProps) {
  const { serviceName } = await params;
  const { page, category } = await lookup(serviceName);
  if (page) {
    return <ApiServicePage page={page} related={await findRelatedServices(serviceName)} />;
  }
  if (!category) notFound();
  const others = (await findServiceCategories()).filter((item) => item.slug !== category.slug);
  return <ServiceCategoryPage category={category} others={others} />;
}

export default function ServiceDetailsPage({ params }: ServicePageProps) {
  return (
    <Suspense fallback={<ServiceDetailSkeleton />}>
      <ServiceDetails params={params} />
    </Suspense>
  );
}

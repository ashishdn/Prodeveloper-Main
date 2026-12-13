import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ServiceDetailSkeleton from "@/components/services/ServiceDetailSkeleton";
import SolutionPageView from "@/components/solutions/SolutionPageView";
import type { SolutionCard } from "@/lib/exprovia-content";
import { findServiceRefs, findSolutionGroups, findSolutionPage } from "@/lib/exprovia-api";

type SolutionPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await findSolutionPage(slug);
  if (!page) return { title: "Solution not found" };
  // The API's SEO titles carry its own brand ("... | Exprovia"): the site
  // template adds this site's name instead.
  const title = page.seo.title.replace(/\s*[|–-]\s*Exprovia\s*$/i, "") || page.name;
  return {
    title,
    description: page.seo.description || page.summary,
    alternates: { canonical: `/solutions/${slug}/` },
  };
}

// One solution from the Exprovia API (see SolutionPageView for the layout).
async function SolutionDetails({ params }: SolutionPageProps) {
  const { slug } = await params;
  const page = await findSolutionPage(slug);
  if (!page) notFound();

  const [groups, serviceRefs] = await Promise.all([findSolutionGroups(), findServiceRefs()]);
  const cards = new Map<string, SolutionCard>();
  for (const group of groups) for (const card of group.solutions) if (!cards.has(card.slug)) cards.set(card.slug, card);
  const groupLabel = groups.find((group) => group.id === page.group)?.label;
  const services = page.serviceIds
    .map((id) => serviceRefs.find((service) => service.slug === id))
    .filter((service) => service !== undefined);
  const related = page.related
    .map((id) => cards.get(id))
    .filter((card) => card !== undefined);

  return <SolutionPageView page={page} groupLabel={groupLabel} services={services} related={related} />;
}

export default function SolutionPage({ params }: SolutionPageProps) {
  return (
    <Suspense fallback={<ServiceDetailSkeleton />}>
      <SolutionDetails params={params} />
    </Suspense>
  );
}

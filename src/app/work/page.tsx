import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import WorkExplorer, { type WorkSort } from "@/components/work/WorkExplorer";
import WorkExplorerSkeleton from "@/components/work/WorkExplorerSkeleton";
import { getWorkCatalog } from "@/services/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore a collection of high-performance websites I've designed and built, filterable by industry and searchable by name, features and tech.",
  alternates: { canonical: "/work/" },
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? "";

async function WorkContent({ searchParams }: { searchParams: SearchParams }) {
  const [items, params] = await Promise.all([getWorkCatalog(), searchParams]);
  // Older links used ?search= and ?filters=industry-type:<slug>.
  const legacyIndustry = /industry-type:([^;,]+)/.exec(first(params.filters))?.[1] ?? "";
  const sort: WorkSort = first(params.sort) === "az" ? "az" : "newest";
  return (
    <WorkExplorer
      items={items}
      initialQuery={(first(params.q) || first(params.search)).slice(0, 200)}
      initialIndustry={first(params.industry) || decodeURIComponent(legacyIndustry)}
      initialSort={sort}
    />
  );
}

export default function WorkPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <PageHero
        variant="showcase"
        badge="My Masterpieces"
        title="Elite Digital Artifacts"
        outline="Crafted for Impact."
        description="Explore a curated collection of high-performance web solutions where cutting-edge tech meets pixel-perfect execution. I don’t just build websites; I deliver digital assets that redefine excellence."
        stats={[
          { value: "Live", label: "Deployments" },
          { value: "Global", label: "Client Base" },
          { value: "Award", label: "Winning Work" },
          { value: "Scalable", label: "Performance" },
        ]}
      />
      <Suspense fallback={<WorkExplorerSkeleton />}>
        <WorkContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}

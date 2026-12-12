import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CaseStudyPage from "@/components/case-study/CaseStudyPage";
import CaseStudySkeleton from "@/components/case-study/CaseStudySkeleton";
import { buildCaseStudy } from "@/components/case-study/model";
import { getProjectBySlug, getProjectSlugs } from "@/services/projects";

type CaseStudyProps = { params: Promise<{ slug: string }> };

// Prerender every known project. Cache Components needs at least one entry,
// so an unreachable WordPress falls back to a placeholder (rendered as 404).
export async function generateStaticParams() {
  const slugs = await getProjectSlugs().catch(() => [] as string[]);
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({ params }: CaseStudyProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getProjectBySlug(slug);
  if (!data) notFound();
  const study = buildCaseStudy(data);
  const title = `${study.name} Case Study`;
  const description = study.subtitle
    ? `${study.name}: ${study.subtitle}. ${study.description}`
    : `${study.name}. ${study.description}`;
  const path = `/project-showcase/${study.slug}`;
  return {
    title,
    description: description.slice(0, 160),
    alternates: { canonical: path },
    openGraph: { title, description: description.slice(0, 160), type: "article", url: path },
  };
}

async function CaseStudyContent({ params }: CaseStudyProps) {
  const { slug } = await params;
  const data = await getProjectBySlug(slug);
  if (!data) notFound();
  return <CaseStudyPage data={data} />;
}

export default function ProjectCaseStudyPage({ params }: CaseStudyProps) {
  return (
    <Suspense fallback={<CaseStudySkeleton />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

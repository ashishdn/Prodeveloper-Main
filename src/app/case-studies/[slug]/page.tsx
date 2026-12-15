import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CaseStudyView from "@/components/case-studies/CaseStudyView";
import ServiceDetailSkeleton from "@/components/services/ServiceDetailSkeleton";
import { findCaseStudies, findCaseStudy, findCaseStudyCardsDetailed } from "@/lib/exprovia-api";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = await findCaseStudy(slug);
  if (!study) return { title: "Case study not found" };
  return {
    title: study.seo.title.replace(/\s*[|–-]\s*Exprovia\s*$/i, "") || `${study.title} Case Study`,
    description: study.seo.description || study.summary,
    alternates: { canonical: `/case-studies/${slug}/` },
  };
}

// One case study from the Exprovia API (see CaseStudyView for the sections).
async function CaseStudyContent({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const [study, all] = await Promise.all([findCaseStudy(slug), findCaseStudies()]);
  if (!study) notFound();
  const more = await findCaseStudyCardsDetailed((all ?? []).filter((item) => item.slug !== slug).slice(0, 3));
  return <CaseStudyView study={study} more={more ?? []} />;
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <Suspense fallback={<ServiceDetailSkeleton />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

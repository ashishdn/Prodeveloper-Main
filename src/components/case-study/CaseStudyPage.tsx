import { getCaseStudyContent } from "@/data/case-studies";
import type { ProjectCaseStudyData } from "@/services/projects";
import CaseStudyCta from "./CaseStudyCta";
import CaseStudyHero from "./CaseStudyHero";
import CaseStudyMore from "./CaseStudyMore";
import CaseStudyPreview from "./CaseStudyPreview";
import {
  CaseStudyDelivered,
  CaseStudyGallery,
  CaseStudyProcess,
  CaseStudyStory,
  type Surface,
} from "./CaseStudySections";
import { buildCaseStudy, buildNeighbour } from "./model";

// Project case study page (/project-showcase/[slug]).
// Dark hero, then light sections that alternate between the soft and white
// surfaces, and a dark closing call to action that runs into the footer.
// Styles: src/styles/sections/case-study.css (pd-case prefix).
export default function CaseStudyPage({ data }: { data: ProjectCaseStudyData }) {
  const study = buildCaseStudy(data);
  const story = getCaseStudyContent(study.slug);
  const hasStory = Boolean(
    story && (story.overview || story.challenge || story.solution || story.results?.length),
  );
  const gallery = (story?.gallery ?? []).filter((src) => src.trim());
  const previous = data.previous ? buildNeighbour(data.previous) : null;
  const next = data.next ? buildNeighbour(data.next) : null;

  // Light sections in order; each takes the surface after the previous one.
  let index = 0;
  const surface = (): Surface => (index++ % 2 === 0 ? "soft" : "white");

  return (
    <>
      <CaseStudyHero study={study} />
      {hasStory && story && <CaseStudyStory story={story} name={study.name} surface={surface()} />}
      {study.image && <CaseStudyPreview study={study} surface={surface()} />}
      {study.deliverables.length > 0 && <CaseStudyDelivered study={study} surface={surface()} />}
      {gallery.length > 0 && <CaseStudyGallery images={gallery} name={study.name} surface={surface()} />}
      <CaseStudyProcess surface={surface()} />
      {previous && next && <CaseStudyMore previous={previous} next={next} surface={surface()} />}
      <CaseStudyCta name={study.name} />
    </>
  );
}

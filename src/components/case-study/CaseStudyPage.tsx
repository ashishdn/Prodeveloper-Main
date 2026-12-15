import { getCaseStudyContent, getCaseStudyHref } from "@/data/case-studies";
import { getProjectSlug } from "@/lib/project-card";
import type { ProjectCaseStudyData } from "@/services/projects";
import CaseStudyCta from "./CaseStudyCta";
import CaseStudyFaq from "./CaseStudyFaq";
import CaseStudyHero from "./CaseStudyHero";
import CaseStudyMore from "./CaseStudyMore";
import CaseStudyOverview from "./CaseStudyOverview";
import { CaseStudyStory, type Surface } from "./CaseStudySections";
import CaseStudyStack from "./CaseStudyStack";
import CaseStudyTools from "./CaseStudyTools";
import CaseStudyWorkflow from "./CaseStudyWorkflow";
import { buildCaseStudy, buildNeighbour } from "./model";

// Project page (/work/[slug]):
// Hero (dark: title, buttons, screenshot slideshow, facts: industry,
// platform, size, built with, features)
// > Project overview (summary, scope)
// > Project workflow (twelve steps, first call to handover, with arrows)
// > Tech stack (each layer: what it is, why it was used, alternatives)
// > Plugins & integrations (every tool, in the order a visitor meets them)
// > Challenge / solution / results (only when written in src/data/case-studies.ts)
// > FAQ (answered from the project data) > What's next (before / after for a
// redesign, else the finished site; previous / next and similar projects)
// > closing call to action (a dark card on a light section, so it stands
// apart from the dark footer).
// Sections without data are left out; light sections alternate white / soft. Styles: src/styles/sections/case-study.css.
export default function CaseStudyPage({ data }: { data: ProjectCaseStudyData }) {
  const story = getCaseStudyContent(getProjectSlug(data.project));
  const study = buildCaseStudy(data, story);
  const caseStudyHref = getCaseStudyHref(study.slug);
  const hasStory = Boolean(story && (story.challenge?.trim() || story.solution?.trim() || story.results?.length));
  const previous = data.previous ? buildNeighbour(data.previous) : null;
  const next = data.next ? buildNeighbour(data.next) : null;
  const related = data.related.map(buildNeighbour);

  let index = 0;
  const surface = (): Surface => (index++ % 2 === 0 ? "white" : "soft");

  return (
    <>
      <CaseStudyHero study={study} caseStudyHref={caseStudyHref} />
      <CaseStudyOverview study={study} overview={story?.overview} caseStudyHref={caseStudyHref} surface={surface()} />
      <CaseStudyWorkflow study={study} surface={surface()} />
      {study.stackItems.length > 0 && <CaseStudyStack study={study} surface={surface()} />}
      {study.tools.length > 0 && <CaseStudyTools study={study} surface={surface()} />}
      {hasStory && story && <CaseStudyStory story={story} name={study.name} surface={surface()} />}
      {study.faq.length > 1 && <CaseStudyFaq study={study} surface={surface()} />}
      <CaseStudyMore
        study={study}
        previous={previous}
        next={next}
        related={related}
        surface={surface()}
      />
      <CaseStudyCta name={study.name} surface={surface()} />
    </>
  );
}

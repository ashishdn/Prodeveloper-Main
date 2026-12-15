import { getCaseStudyContent, getCaseStudyHref } from "@/data/case-studies";
import type { ProjectCaseStudyData } from "@/services/projects";
import CaseStudyCta from "./CaseStudyCta";
import CaseStudyFaq from "./CaseStudyFaq";
import CaseStudyHero from "./CaseStudyHero";
import CaseStudyMore from "./CaseStudyMore";
import CaseStudyOverview from "./CaseStudyOverview";
import CaseStudyScreens from "./CaseStudyScreens";
import { CaseStudyStory, type Surface } from "./CaseStudySections";
import CaseStudyStack from "./CaseStudyStack";
import CaseStudyTools from "./CaseStudyTools";
import { buildCaseStudy, buildNeighbour } from "./model";

// Project page (/work/[slug]):
// Hero (dark: title, View Case Study, live site, homepage, facts)
// > What I did (overview, scope, every part of the build)
// > Tech stack (platform, theme, technologies, plugins as layers + counts)
// > Plugins & integrations (every tool, grouped by purpose)
// > Challenge / solution / results (only when written in src/data/case-studies.ts)
// > Project screens (full page to scroll + views, opens a viewer)
// > FAQ (answered from the project data) > What's next (case study card,
// previous / next and similar projects) > closing call to action (dark).
// Sections without data are left out; light sections alternate white / soft. Styles: src/styles/sections/case-study.css.
export default function CaseStudyPage({ data }: { data: ProjectCaseStudyData }) {
  const study = buildCaseStudy(data);
  const story = getCaseStudyContent(study.slug);
  const caseStudyHref = getCaseStudyHref(study.slug);
  const hasStory = Boolean(story && (story.challenge?.trim() || story.solution?.trim() || story.results?.length));
  const gallery = (story?.gallery ?? []).filter((src) => src.trim());
  const previous = data.previous ? buildNeighbour(data.previous) : null;
  const next = data.next ? buildNeighbour(data.next) : null;
  const related = data.related.map(buildNeighbour);
  const hasStack = [study.platforms, study.themes, study.techs, study.tools].filter((list) => list.length).length > 1;

  let index = 0;
  const surface = (): Surface => (index++ % 2 === 0 ? "white" : "soft");

  return (
    <>
      <CaseStudyHero study={study} caseStudyHref={caseStudyHref} />
      <CaseStudyOverview study={study} overview={story?.overview} caseStudyHref={caseStudyHref} surface={surface()} />
      {hasStack && <CaseStudyStack study={study} surface={surface()} />}
      {study.tools.length > 0 && <CaseStudyTools study={study} surface={surface()} />}
      {hasStory && story && <CaseStudyStory story={story} name={study.name} surface={surface()} />}
      {(study.image || gallery.length > 0) && <CaseStudyScreens study={study} gallery={gallery} surface={surface()} />}
      {study.faq.length > 1 && <CaseStudyFaq study={study} surface={surface()} />}
      <CaseStudyMore
        study={study}
        caseStudyHref={caseStudyHref}
        previous={previous}
        next={next}
        related={related}
        surface={surface()}
      />
      <CaseStudyCta name={study.name} />
    </>
  );
}

import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { CaseIcon } from "./icons";
import type { CaseStudyModel } from "./model";
import type { Surface } from "./CaseStudySections";

/*
 * Project overview: the summary (the owner's own words from
 * src/data/case-studies.ts, else written from the project data) beside the
 * scope card (features, a few counts and a link to the workflow), the two
 * columns the same height. The workflow follows in its own section (CaseStudyWorkflow).
 */
export default function CaseStudyOverview({
  study,
  overview,
  caseStudyHref,
  surface,
}: {
  study: CaseStudyModel;
  overview?: string;
  caseStudyHref: string;
  surface: Surface;
}) {
  // Counts shown at the foot of the scope card (only those above zero).
  const stats = [
    { value: study.features.length, label: study.features.length === 1 ? "Feature" : "Features" },
    { value: study.tools.length, label: study.tools.length === 1 ? "Plugin or integration" : "Plugins & integrations" },
    { value: study.stackItems.length, label: study.stackItems.length === 1 ? "Stack layer" : "Stack layers" },
  ].filter((stat) => stat.value > 0);

  return (
    <section
      id="overview"
      className={`pd-surface pd-surface--${surface} pd-case-overview px-6 py-20 md:py-28 lg:py-32`}
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-case-overview__grid">
          <div className="pd-case-overview__intro">
            <SectionHeading align="left" eyebrow="Project overview" title="What I did on" accent="this project" />
            <p className="pd-case-overview__text" data-reveal>
              {overview?.trim() || study.summary}
            </p>
            <Link href={caseStudyHref} className="pd-case-overview__more" data-reveal>
              <CaseIcon name="book" />
              Read the full case study
              <CaseIcon name="arrowRight" className="pd-case-overview__arrow" />
            </Link>
          </div>

          {(study.features.length > 0 || stats.length > 0) && (
            <div className="pd-case-overview__scope" data-reveal>
              <div className="pd-case-overview__scope-head">
                <p className="pd-case-overview__label">Project scope</p>
                {study.features.length > 0 && (
                  <span className="pd-case-overview__count">
                    {study.features.length} {study.features.length === 1 ? "feature" : "features"}
                  </span>
                )}
              </div>
              {study.features.length > 0 && (
                <ul>
                  {study.features.map((feature) => (
                    <li key={feature}>
                      <CaseIcon name="check" strokeWidth={2.6} />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}
              {stats.length > 0 && (
                <dl className="pd-case-overview__stats">
                  {stats.map((stat) => (
                    <div key={stat.label}>
                      <dt>{stat.label}</dt>
                      <dd>{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <a href="#workflow" className="pd-case-overview__flow">
                See how it came together
                <CaseIcon name="arrowRight" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

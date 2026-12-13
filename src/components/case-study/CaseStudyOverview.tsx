import Link from "next/link";
import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { CaseIcon } from "./icons";
import type { CaseStudyModel } from "./model";
import type { Surface } from "./CaseStudySections";

const reveal = (index: number) => ({ "--reveal-i": index % 4 }) as CSSProperties;
const pad = (value: number) => String(value).padStart(2, "0");

/*
 * What I did on the project: the overview on the left (the owner's own words
 * from src/data/case-studies.ts, else a summary of the project data) with the
 * scope as a checklist, and every piece of the build as a numbered row on the
 * right.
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
  return (
    <section
      id="overview"
      className={`pd-surface pd-surface--${surface} pd-case-overview px-6 py-20 md:py-28 lg:py-32`}
    >
      <div className="relative mx-auto grid max-w-7xl pd-case-overview__grid">
        <div className="pd-case-overview__intro">
          <SectionHeading align="left" eyebrow="Project overview" title="What I did on" accent="this project" />
          <p className="pd-case-overview__text" data-reveal>
            {overview?.trim() || study.summary}
          </p>

          {study.features.length > 0 && (
            <div className="pd-case-overview__scope" data-reveal>
              <p className="pd-case-overview__label">Project scope</p>
              <ul>
                {study.features.map((feature) => (
                  <li key={feature}>
                    <CaseIcon name="check" strokeWidth={2.6} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Link href={caseStudyHref} className="pd-case-overview__more" data-reveal>
            <CaseIcon name="book" />
            Read the full case study
            <CaseIcon name="arrowRight" className="pd-case-overview__arrow" />
          </Link>
        </div>

        <ol className="pd-case-work" aria-label={`What was built for ${study.name}`}>
          {study.deliverables.map((item, index) => (
            <li key={item.title} className="pd-case-work__item" data-reveal style={reveal(index)}>
              <span className="pd-case-work__num" aria-hidden="true">
                {pad(index + 1)}
              </span>
              <span className="pd-case-work__icon" aria-hidden="true">
                <CaseIcon name={item.icon} />
              </span>
              <div className="pd-case-work__body">
                <h3 className="pd-case-work__title">{item.title}</h3>
                {item.text && <p className="pd-case-work__text">{item.text}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

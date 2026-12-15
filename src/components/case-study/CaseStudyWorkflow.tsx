import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { CaseIcon } from "./icons";
import type { CaseStudyModel } from "./model";
import type { Surface } from "./CaseStudySections";

const pad = (value: number) => String(value).padStart(2, "0");

/*
 * The workflow, A to Z: twelve numbered cards from the first conversation to
 * the handover, four to a row with arrows between them. The whole card fills
 * in turn, one after another (CSS only, off for reduced motion; see
 * .pd-case-flow in case-study.css).
 */
export default function CaseStudyWorkflow({ study, surface }: { study: CaseStudyModel; surface: Surface }) {
  return (
    <section
      id="workflow"
      className={`pd-surface pd-surface--${surface} pd-case-workflow px-6 py-20 md:py-28 lg:py-32`}
    >
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Project workflow"
          title="From the first call"
          accent="to launch"
          description={`How ${study.name} came together, step by step: every stage from the first conversation to the handover.`}
        />

        <ol
          className="pd-case-flow"
          aria-label={`How ${study.name} was delivered`}
          style={{ "--flow-steps": study.process.length } as CSSProperties}
        >
          {study.process.map((step, index) => (
            <li
              key={step.title}
              className="pd-case-flow__item"
              data-reveal
              style={{ "--flow-i": index, "--reveal-i": index % 4 } as CSSProperties}
            >
              <article className="pd-case-flow__card">
                <div className="pd-case-flow__top">
                  <span className="pd-case-flow__icon" aria-hidden="true">
                    <CaseIcon name={step.icon} />
                  </span>
                  <span className="pd-case-flow__num">
                    <span className="sr-only">Step </span>
                    {pad(index + 1)}
                  </span>
                </div>
                <h3 className="pd-case-flow__name">{step.title}</h3>
                <p className="pd-case-flow__text">{step.text}</p>
              </article>
              {index < study.process.length - 1 && (
                <span className="pd-case-flow__arrow" aria-hidden="true">
                  <CaseIcon name="arrowRight" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

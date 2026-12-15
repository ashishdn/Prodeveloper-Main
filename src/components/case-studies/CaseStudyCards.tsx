import type { CSSProperties } from "react";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { ArrowIcon } from "@/components/services/page/parts";
import ResponsiveImage from "@/components/insights/ResponsiveImage";
import type { CaseStudyCard } from "@/lib/exprovia-content";

const pad = (n: number) => String(n).padStart(2, "0");
const reveal = (index: number) => ({ "--reveal-i": index % 3 }) as CSSProperties;

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2" />
    </svg>
  );
}

/**
 * Case study cards (the listing and "more case studies" on a detail page):
 * a tinted top with the case number, a demo label and the cover in a browser
 * frame, then client, delivery time, title, industry, two results and an
 * arrow. The whole card is one link; hover only changes colour and shadow.
 */
export function CaseStudyGrid({ studies, numbered = true }: { studies: CaseStudyCard[]; numbered?: boolean }) {
  return (
    <ul className="pd-cs2-grid">
      {studies.map((study, index) => (
        <li key={study.slug} className="pd-cs2-card" data-tint={index % 3} data-reveal style={reveal(index)}>
          <div className="pd-cs2-card__top">
            <div className="pd-cs2-card__badges">
              {numbered && <span className="pd-cs2-card__num">Case {pad(index + 1)}</span>}
              {study.demo && <span className="pd-cs2-card__demo">Demonstration project</span>}
            </div>
            <div className="pd-cs2-frame">
              <div className="pd-cs2-frame__bar" aria-hidden="true">
                <i />
                <i />
                <i />
                {study.client && <span>{study.client}</span>}
              </div>
              <div className="pd-cs2-frame__media">
                {study.imageUrl && (
                  <ResponsiveImage
                    src={study.imageUrl}
                    alt=""
                    sizes="(min-width: 1280px) 380px, (min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                    widths={[480, 800]}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="pd-cs2-card__body">
            {(study.client || study.duration) && (
              <p className="pd-cs2-card__meta">
                {study.client && <span className="pd-cs2-card__client">{study.client}</span>}
                {study.duration && (
                  <span className="pd-cs2-card__time">
                    <ClockIcon />
                    {study.duration}
                  </span>
                )}
              </p>
            )}
            <h3 className="pd-cs2-card__title">
              <Link href={`/case-studies/${study.slug}/`} className="pd-cs2-card__link">
                {study.title}
              </Link>
            </h3>
            {study.industry && (
              <ul className="pd-cs2-card__tags" aria-label="Industry">
                <li>{study.industry}</li>
              </ul>
            )}
            <div className="pd-cs2-card__bottom">
              {study.metrics.length > 0 && (
                <dl className="pd-cs2-card__metrics">
                  {study.metrics.slice(0, 2).map((metric) => (
                    <div key={metric.label} title={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="pd-cs2-card__foot">
                <span className="pd-cs2-card__read">Read the case study</span>
                <span className="pd-cs2-card__go" aria-hidden="true">
                  <ArrowIcon className="size-4" />
                </span>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/**
 * The case studies listing (white): heading and cards, or a short note when
 * nothing is published yet (or the list could not be loaded).
 */
export default function CaseStudyCards({ studies }: { studies: CaseStudyCard[] | null }) {
  return (
    <section id="browse" className="pd-surface pd-surface--white pd-sp-section">
      <div className="pd-sp-wrap">
        {studies && studies.length > 0 ? (
          <>
            <div className="pd-cs2-head" data-reveal>
              <SectionHeading align="left" eyebrow="The project library" title="Browse all" accent="case studies" />
              <p className="pd-cs2-head__text">
                Open a story to see the goals, the engineering decisions and the results, phase by phase.
              </p>
            </div>
            <CaseStudyGrid studies={studies} />
          </>
        ) : (
          <div className="pd-sol-empty" data-reveal>
            <p className="pd-sol-empty__title">
              {studies ? "No case studies published yet" : "Case studies could not be loaded"}
            </p>
            <p className="pd-sol-empty__text">
              {studies
                ? "Detailed case studies will appear here as soon as they are published. Until then, my work shows the websites I have built."
                : "Please try again in a moment. Until then, my work shows the websites I have built."}
            </p>
            <div className="pd-sol-empty__actions">
              <Link href="/work/" className="pd-btn">
                <span>See my work</span>
                <ButtonIcon />
              </Link>
              <Link href="/#contact" className="pd-btn pd-btn--dark">
                <span>Start a project</span>
                <ButtonIcon />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

const PHASES = [
  ["Discovery & requirements", "The business problem, the people affected and what the system had to do."],
  ["Strategy & planning", "Constraints, risks and the success criteria agreed before any build."],
  ["Design & development", "Architecture, stack choices, UX decisions and how the work was delivered."],
  ["Quality & deployment", "Security, testing, performance and the path to a controlled rollout."],
  ["Delivery & impact", "The finished product and the results against the starting point."],
  ["Lessons & roadmap", "What was learned and where the product goes next."],
] as const;

/** How every case study is organised (soft surface). */
export function CaseStudyPhasesIntro() {
  return (
    <section className="pd-surface pd-surface--soft pd-sp-section">
      <div className="pd-sp-wrap">
        <div className="pd-cs2-head" data-reveal>
          <SectionHeading align="left" eyebrow="Inside every story" title="From first question" accent="to roadmap" />
          <p className="pd-cs2-head__text">
            Every case study is written in the same six phases, so you can see how the work is thought through, not only
            what was shipped.
          </p>
        </div>
        <ol className="pd-cs2-phases">
          {PHASES.map(([title, text], index) => (
            <li key={title} className="pd-cs2-phases__item" data-tint={index % 3} data-reveal style={reveal(index)}>
              <span className="pd-cs2-phases__num">{pad(index + 1)}</span>
              <h3 className="pd-cs2-phases__title">{title}</h3>
              <p className="pd-cs2-phases__text">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

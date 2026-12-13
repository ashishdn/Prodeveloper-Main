import Image from "next/image";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import { CaseIcon } from "./icons";
import type { CaseStudyModel, NeighbourModel } from "./model";
import type { Surface } from "./CaseStudySections";

function NeighbourCard({ project, direction }: { project: NeighbourModel; direction: "previous" | "next" }) {
  const label = direction === "previous" ? "Previous project" : "Next project";
  return (
    <Link href={project.href} className="pd-case-next" data-spotlight aria-label={`${label}: ${project.name}`}>
      <span className="pd-case-next__thumb">
        {project.image && (
          <Image
            src={project.image.src}
            alt=""
            fill
            sizes="(max-width: 767px) 40vw, 240px"
            className="pd-case-next__img"
          />
        )}
      </span>
      <span className="pd-case-next__body">
        <span className="pd-case-next__dir">
          <CaseIcon name={direction === "previous" ? "arrowLeft" : "arrowRight"} />
          {label}
        </span>
        <span className="pd-case-next__name">{project.name}</span>
        <span className="pd-case-next__kicker">{project.kicker}</span>
        <span className="pd-case-next__cta">
          View project
          <CaseIcon name="arrowRight" />
        </span>
      </span>
    </Link>
  );
}

/*
 * What's next, in one section: the project's case study (a dark card with
 * the homepage peeking out at the bottom) beside the previous / next project.
 * Without neighbours the case study card takes the full width.
 */
export default function CaseStudyMore({
  study,
  caseStudyHref,
  previous,
  next,
  surface,
}: {
  study: CaseStudyModel;
  caseStudyHref: string;
  previous: NeighbourModel | null;
  next: NeighbourModel | null;
  surface: Surface;
}) {
  const neighbours = previous && next;
  return (
    <section className={`pd-surface pd-surface--${surface} pd-case-more px-6 py-20 md:py-28`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-case-more__head">
          <SectionHeading align="left" eyebrow="What's next" title="Keep" accent="exploring" />
          <Link href="/work/" className="pd-btn pd-btn--dark pd-case-more__all">
            <span>All projects</span>
            <ButtonIcon />
          </Link>
        </div>

        <div className={`pd-case-after ${neighbours ? "" : "pd-case-after--solo"}`}>
          <article className="pd-case-feature" data-reveal>
            <div className="pd-case-feature__copy">
              <span className="pd-case-feature__kicker">
                <CaseIcon name="book" />
                Case study
              </span>
              <h3 className="pd-case-feature__title">The full story behind {study.name}</h3>
              <p className="pd-case-feature__text">
                The brief, the approach and the results, step by step.
              </p>
              <div className="pd-case-feature__actions">
                <Link href={caseStudyHref} className="pd-btn">
                  <span>View Case Study</span>
                  <ButtonIcon />
                </Link>
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pd-case-feature__site"
                    aria-label={`Visit live site: ${study.name} (opens in a new tab)`}
                  >
                    Visit live site
                    <CaseIcon name="external" />
                  </a>
                )}
              </div>
            </div>
            {study.image && (
              <div className="pd-case-feature__peek" aria-hidden="true">
                <span className="pd-case-feature__peek-bar">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="pd-case-feature__peek-shot">
                  <Image src={study.image.src} alt="" fill sizes="(max-width: 1023px) 86vw, 560px" />
                </span>
              </div>
            )}
          </article>

          {neighbours && (
            <nav aria-label="More projects">
              <SpotlightArea className="pd-case-more__grid">
                <NeighbourCard project={previous} direction="previous" />
                <NeighbourCard project={next} direction="next" />
              </SpotlightArea>
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}

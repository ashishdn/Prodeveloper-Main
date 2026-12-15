import Image from "next/image";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import BeforeAfter from "./BeforeAfter";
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

function RelatedCard({ project }: { project: NeighbourModel }) {
  return (
    <li className="pd-case-rel" data-spotlight data-reveal>
      <span className="pd-case-rel__thumb" aria-hidden="true">
        {project.image && (
          <Image src={project.image.src} alt="" fill sizes="(max-width: 767px) 90vw, 380px" className="pd-case-rel__img" />
        )}
      </span>
      <span className="pd-case-rel__body">
        <span className="pd-case-rel__kicker">{project.kicker}</span>
        <Link href={project.href} className="pd-case-rel__name">
          {project.name}
        </Link>
        {project.platforms.length > 0 && (
          <span className="pd-case-rel__tags">
            {project.platforms.map((platform) => (
              <span key={platform}>{platform}</span>
            ))}
          </span>
        )}
        <span className="pd-case-rel__cta" aria-hidden="true">
          View project
          <CaseIcon name="arrowRight" />
        </span>
      </span>
    </li>
  );
}

/** The heading and line for the result card: a before / after, a redesign, or a new build. */
function resultCopy(study: CaseStudyModel, compare: boolean) {
  const platform = study.platformItems.map((item) => item.label).slice(0, 2).join(" and ");
  if (compare) {
    return {
      kicker: "Before & after",
      title: `The ${study.name} redesign, side by side`,
      text: "Drag the slider to compare the old website with the new one.",
    };
  }
  const parts = [
    study.features.length ? `${study.features.length} ${study.features.length === 1 ? "feature" : "features"}` : "",
    study.tools.length
      ? `${study.tools.length} ${study.tools.length === 1 ? "plugin or integration" : "plugins & integrations"}`
      : "",
  ].filter(Boolean);
  const built = `${platform ? `Built on ${platform}` : "Built"}${parts.length ? ` with ${parts.join(" and ")}` : ""}`;
  if (study.redesign) {
    return {
      kicker: "Redesign",
      title: `The redesigned ${study.name} website`,
      text: `${built}${study.liveUrl && study.domain ? `, and live at ${study.domain}` : ""}.`,
    };
  }
  return {
    kicker: "The result",
    title: study.liveUrl ? `${study.name}, live and running` : `The finished ${study.name} website`,
    text: `${built}${study.liveUrl && study.domain ? `, and live at ${study.domain}` : ""}.`,
  };
}

/*
 * What's next, in one section: the result (a before / after slider for a
 * redesign with an old screenshot in case-studies.ts, else the finished
 * site with the homepage peeking out) beside the previous / next project.
 * Without neighbours the result card takes the full width. Below them, up
 * to three similar projects (shared industry, platform or features).
 */
export default function CaseStudyMore({
  study,
  previous,
  next,
  related = [],
  surface,
}: {
  study: CaseStudyModel;
  previous: NeighbourModel | null;
  next: NeighbourModel | null;
  related?: NeighbourModel[];
  surface: Surface;
}) {
  const neighbours = previous && next;
  const compare = Boolean(study.redesign && study.before && study.image);
  const copy = resultCopy(study, compare);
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
          <article className={`pd-case-feature ${compare ? "pd-case-feature--ba" : ""}`} data-reveal>
            <div className="pd-case-feature__copy">
              <span className="pd-case-feature__kicker">
                <CaseIcon name={compare ? "split" : study.redesign ? "sparkles" : "rocket"} />
                {copy.kicker}
              </span>
              <h3 className="pd-case-feature__title">{copy.title}</h3>
              <p className="pd-case-feature__text">{copy.text}</p>
              <div className="pd-case-feature__actions">
                {study.liveUrl && (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pd-btn"
                    aria-label={`Visit live site: ${study.name} (opens in a new tab)`}
                  >
                    <span>Visit Live Site</span>
                    <ButtonIcon />
                  </a>
                )}
                <Link href="/#contact" className="pd-case-feature__site">
                  Start a similar project
                  <CaseIcon name="arrowRight" />
                </Link>
              </div>
            </div>
            {compare && study.before && study.image ? (
              <div className="pd-case-feature__compare">
                <BeforeAfter before={study.before} after={study.image} name={study.name} />
              </div>
            ) : (
              study.image && (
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
              )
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

        {related.length > 0 && (
          <div className="pd-case-related">
            <h3 className="pd-case-related__title">
              Similar projects
              <span>Same industry, platform or features</span>
            </h3>
            <SpotlightArea as="ul" className="pd-case-related__grid">
              {related.map((project) => (
                <RelatedCard key={project.href} project={project} />
              ))}
            </SpotlightArea>
          </div>
        )}
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ButtonIcon } from "@/components/ButtonIcon";
import { CaseIcon } from "./icons";
import type { CaseStudyModel } from "./model";

const MAX_LOGOS = 4;

// Dark page hero: breadcrumb, title and the two actions (case study, live
// site) on the left, the homepage in a browser window on the right (below on
// phones), then a strip with the project facts.
export default function CaseStudyHero({
  study,
  caseStudyHref,
}: {
  study: CaseStudyModel;
  caseStudyHref: string;
}) {
  const image = study.image;
  const extraTechs = study.techs.length - MAX_LOGOS;
  // Upscaling a narrow screenshot more than ~2x turns it soft.
  const frame = image
    ? ({ "--frame-max": `${Math.round(Math.min(640, Math.max(420, image.width * 1.6)))}px` } as CSSProperties)
    : undefined;

  return (
    <section className="hero-bg pd-case-hero px-6 pt-32 pb-16 md:pt-40 md:pb-24">
      <div className="pd-case-hero__glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="pd-case-crumbs">
          <ol>
            <li>
              <Link href="/">Home</Link>
              <CaseIcon name="chevronRight" className="pd-case-crumbs__sep" />
            </li>
            <li>
              <Link href="/work/">Work</Link>
              <CaseIcon name="chevronRight" className="pd-case-crumbs__sep" />
            </li>
            <li>
              <span aria-current="page">{study.name}</span>
            </li>
          </ol>
        </nav>

        <div className={`pd-case-hero__grid ${image ? "" : "pd-case-hero__grid--solo"}`}>
          <div className="pd-case-hero__copy pd-heading--dark">
            <span className="pd-eyebrow">
              <span className="pd-eyebrow__dot" aria-hidden="true" />
              {study.eyebrow}
            </span>
            <h1 className="pd-page-title pd-case-hero__title">{study.name}</h1>
            {study.subtitle && <p className="pd-case-hero__subtitle">{study.subtitle}</p>}
            <p className="pd-case-hero__lede">{study.description}</p>

            <div className="pd-case-hero__actions">
              <Link href={caseStudyHref} className="pd-btn">
                <span>View Case Study</span>
                <ButtonIcon />
              </Link>
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pd-btn pd-btn--light"
                  aria-label={`Visit live site: ${study.name} (opens in a new tab)`}
                >
                  <span>Visit Live Site</span>
                  <ButtonIcon />
                </a>
              )}
            </div>
            <a href="#screens" className="pd-case-hero__jump">
              <CaseIcon name="image" />
              See the project screens
            </a>
          </div>

          {image && (
            <div className="pd-case-hero__visual" style={frame}>
              <figure className="pd-case-browser pd-case-browser--hero">
                <div className="pd-case-browser__bar">
                  <span className="pd-case-browser__dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="pd-case-browser__url">
                    <CaseIcon name="lock" />
                    <span>{study.domain ?? study.name}</span>
                  </span>
                  <span className="pd-case-browser__open" aria-hidden="true" />
                </div>
                <div className="pd-case-browser__viewport">
                  <Image
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 1023px) 92vw, 640px"
                    alt={`Homepage of the ${study.name} website`}
                    className="pd-case-browser__shot"
                    priority
                  />
                </div>
              </figure>
              {study.liveUrl && study.domain && (
                <span className="pd-case-hero__live" aria-hidden="true">
                  <span className="pd-case-hero__live-dot" />
                  Live
                </span>
              )}
            </div>
          )}
        </div>

        <dl className="pd-case-strip" aria-label="Project facts">
          {study.platforms.length === 0 && (
            <div className="pd-case-strip__item">
              <dt>Client</dt>
              <dd className="pd-case-strip__value">{study.name}</dd>
            </div>
          )}
          {study.industries.length > 0 && (
            <div className="pd-case-strip__item">
              <dt>Industry</dt>
              <dd className="pd-case-strip__value">{study.industries.join(", ")}</dd>
            </div>
          )}
          {study.platforms.length > 0 && (
            <div className="pd-case-strip__item">
              <dt>Platform</dt>
              <dd className="pd-case-strip__value">{study.platforms.join(", ")}</dd>
            </div>
          )}
          {study.sizes.length > 0 && (
            <div className="pd-case-strip__item">
              <dt>Project size</dt>
              <dd className="pd-case-strip__value">{study.sizes.join(" / ")}</dd>
            </div>
          )}
          {study.techs.length > 0 && (
            <div className="pd-case-strip__item">
              <dt>Built with</dt>
              <dd>
                <ul className="pd-case-strip__logos">
                  {study.techs.slice(0, MAX_LOGOS).map((tech) => (
                    <li key={tech.label} title={tech.label}>
                      <span className="pd-case-chip__logo">
                        {tech.logo ? (
                          <Image src={tech.logo} alt="" width={16} height={16} sizes="16px" />
                        ) : (
                          <CaseIcon name="code" strokeWidth={2.2} />
                        )}
                      </span>
                      <span className="pd-case-strip__tech">{tech.label}</span>
                    </li>
                  ))}
                  {extraTechs > 0 && <li className="pd-case-strip__more">+{extraTechs}</li>}
                </ul>
              </dd>
            </div>
          )}
          {study.liveUrl && study.domain ? (
            <div className="pd-case-strip__item">
              <dt>Live website</dt>
              <dd>
                <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="pd-case-facts__link">
                  <CaseIcon name="globe" />
                  <span>{study.domain}</span>
                  <CaseIcon name="external" className="pd-case-facts__ext" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
          ) : (
            study.features.length > 0 && (
              <div className="pd-case-strip__item">
                <dt>Scope</dt>
                <dd className="pd-case-strip__value">{study.features.length} key features</dd>
              </div>
            )
          )}
        </dl>
      </div>
    </section>
  );
}

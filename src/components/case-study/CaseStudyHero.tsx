import Link from "next/link";
import type { CSSProperties } from "react";
import { ButtonIcon } from "@/components/ButtonIcon";
import CaseStudyFacts from "./CaseStudyFacts";
import HeroSlides from "./HeroSlides";
import { CaseIcon } from "./icons";
import type { CaseStudyModel } from "./model";

export default function CaseStudyHero({
  study,
  caseStudyHref,
}: {
  study: CaseStudyModel;
  caseStudyHref: string;
}) {
  const image = study.image;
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

        <div className={`pd-case-hero__grid ${study.slides.length ? "" : "pd-case-hero__grid--solo"}`}>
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
          </div>

          {study.slides.length > 0 && (
            <div className="pd-case-hero__visual" style={frame}>
              <HeroSlides
                slides={study.slides}
                name={study.name}
                domain={study.domain}
                live={Boolean(study.liveUrl && study.domain)}
              />
            </div>
          )}
        </div>

        <CaseStudyFacts study={study} />
      </div>
    </section>
  );
}

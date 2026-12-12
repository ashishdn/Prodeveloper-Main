import Image from "next/image";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { CaseIcon } from "./icons";
import type { CaseStudyModel } from "./model";

const MAX_FEATURES = 4;

// Dark page hero: breadcrumb, title and actions on the left, a glass
// "project snapshot" panel with the facts on the right (below on mobile).
export default function CaseStudyHero({ study }: { study: CaseStudyModel }) {
  const moreFeatures = study.features.length - MAX_FEATURES;

  return (
    <section className="hero-bg pd-case-hero px-6 pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="pd-case-hero__glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb" className="pd-case-crumbs">
          <ol>
            <li>
              <Link href="/">Home</Link>
              <CaseIcon name="chevronRight" className="pd-case-crumbs__sep" />
            </li>
            <li>
              <Link href="/project-showcase">Project Showcase</Link>
              <CaseIcon name="chevronRight" className="pd-case-crumbs__sep" />
            </li>
            <li>
              <span aria-current="page">{study.name}</span>
            </li>
          </ol>
        </nav>

        <div className="pd-case-hero__grid">
          <div className="pd-case-hero__copy pd-heading--dark">
            <span className="pd-eyebrow">
              <span className="pd-eyebrow__dot" aria-hidden="true" />
              {study.eyebrow}
            </span>
            <h1 className="pd-page-title pd-case-hero__title">{study.name}</h1>
            {study.subtitle && <p className="pd-case-hero__subtitle">{study.subtitle}</p>}
            <p className="pd-case-hero__lede">{study.description}</p>

            <div className="pd-case-hero__actions">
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
              <Link href="/#contact" className="pd-btn pd-btn--light">
                <span>Start a similar project</span>
                <ButtonIcon />
              </Link>
            </div>
          </div>

          <aside className="pd-case-facts" aria-label="Project snapshot">
            <p className="pd-case-facts__label">
              <CaseIcon name="info" />
              Project snapshot
            </p>
            <dl className="pd-case-facts__list">
              {study.techs.length > 0 && (
                <div className="pd-case-facts__row">
                  <dt>Platform</dt>
                  <dd>
                    <ul className="pd-case-chips" aria-label="Built with">
                      {study.techs.map((tech) => (
                        <li key={tech.label} className="pd-case-chip pd-case-chip--tech">
                          <span className="pd-case-chip__logo">
                            {tech.logo ? (
                              <Image src={tech.logo} alt="" width={16} height={16} sizes="16px" />
                            ) : (
                              <CaseIcon name="code" strokeWidth={2.2} />
                            )}
                          </span>
                          {tech.label}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
              {study.industries.length > 0 && (
                <div className="pd-case-facts__row">
                  <dt>Industry</dt>
                  <dd className="pd-case-facts__text">{study.industries.join(", ")}</dd>
                </div>
              )}
              {study.features.length > 0 && (
                <div className="pd-case-facts__row">
                  <dt>Key features</dt>
                  <dd>
                    <ul className="pd-case-chips">
                      {study.features.slice(0, MAX_FEATURES).map((feature) => (
                        <li key={feature} className="pd-case-chip">
                          {feature}
                        </li>
                      ))}
                      {moreFeatures > 0 && (
                        <li className="pd-case-chip pd-case-chip--more">+{moreFeatures} more</li>
                      )}
                    </ul>
                  </dd>
                </div>
              )}
              {study.liveUrl && study.domain && (
                <div className="pd-case-facts__row">
                  <dt>Live website</dt>
                  <dd>
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pd-case-facts__link"
                    >
                      <CaseIcon name="globe" />
                      <span>{study.domain}</span>
                      <CaseIcon name="external" className="pd-case-facts__ext" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

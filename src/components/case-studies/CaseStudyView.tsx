import type { CSSProperties } from "react";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import InViewFlag from "@/components/InViewFlag";
import { SectionHeading } from "@/components/SectionHeading";
import InsightBody from "@/components/insights/InsightBody";
import { CheckIcon, splitAccent } from "@/components/services/page/parts";
import { formatDate, type CaseStudy, type CaseStudyCard, type CaseStudySection } from "@/lib/exprovia-content";
import { CaseStudyGrid } from "./CaseStudyCards";

const reveal = (index: number, columns = 3) => ({ "--reveal-i": index % columns }) as CSSProperties;

function Story({ section, tone }: { section: CaseStudySection; tone: "challenge" | "solution" }) {
  return (
    <div className="pd-sp-card pd-cs-story" data-tone={tone} data-reveal>
      <p className="pd-cs-story__kicker">{tone === "challenge" ? "Challenge" : "Solution"}</p>
      <h2 className="pd-cs-story__title">{section.heading}</h2>
      {section.body && (
        <div className="pd-cs-story__body">
          <InsightBody body={section.body} />
        </div>
      )}
      {section.items.length > 0 && (
        <ul className="pd-cs-story__list">
          {section.items.map((item) => (
            <li key={item}>
              <span className="pd-svd-panel__check" aria-hidden="true">
                <CheckIcon className="size-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * One case study from the Exprovia API. Section order, top to bottom:
 * Hero (dark) > Results (dark band) > Challenge + Solution (white)
 * > The full story (soft) > Gallery (white) > Client words (soft)
 * > More case studies + call to action (white). Sections without data are
 * left out. Styles: case-studies.css on top of .pd-svd-* / .pd-sp-* / .pd-sol-*.
 */
export default function CaseStudyView({ study, more }: { study: CaseStudy; more: CaseStudyCard[] }) {
  const { lead, accent } = splitAccent(study.title, 2);
  const facts = [
    study.client && { label: "Client", value: study.client },
    study.industry && { label: "Industry", value: study.industry },
    study.duration && { label: "Timeline", value: study.duration },
    study.date && { label: "Completed", value: formatDate(study.date) },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact));
  const chips = [...study.services, ...study.tags].filter((item, i, all) => all.indexOf(item) === i);

  return (
    <>
      <section className="hero-bg pd-svd-hero">
        <InViewFlag />
        <div className="pd-svd-hero__glow" aria-hidden="true" />
        <div className="pd-svd-hero__inner">
          <div className="pd-svd-hero__copy">
            <nav aria-label="Breadcrumb" className="pd-svd-crumbs">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/case-studies/">Case Studies</Link>
                </li>
                <li aria-current="page">{study.title}</li>
              </ol>
            </nav>
            <span className="pd-eyebrow pd-svd-hero__eyebrow">
              <span className="pd-eyebrow__dot" aria-hidden="true" />
              {study.industry || "Case study"}
            </span>
            <h1 className="pd-svd-hero__title pd-sp-hero__title">
              {lead && <>{lead} </>}
              <span className="pd-svd-hero__accent">{accent}</span>
            </h1>
            {study.summary && <p className="pd-svd-hero__intro">{study.summary}</p>}
            <div className="pd-svd-hero__actions">
              <Link href="/#contact" className="pd-btn">
                <span>Start a similar project</span>
                <ButtonIcon />
              </Link>
              {study.liveUrl && (
                <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="pd-btn pd-svd-ghost">
                  <span>Visit the live site</span>
                  <ButtonIcon />
                </a>
              )}
            </div>
          </div>

          <aside className="pd-svd-panel" aria-label="Project at a glance">
            {study.imageUrl && (
              <div className="pd-cat-hero__art pd-cs-cover">
                {/* Case study images can come from any host the API uses. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={study.imageUrl} alt="" decoding="async" />
              </div>
            )}
            {facts.length > 0 && (
              <dl className="pd-sp-facts">
                {facts.map((fact) => (
                  <div key={fact.label} className="pd-sp-facts__item">
                    <dt className="pd-sp-facts__label">{fact.label}</dt>
                    <dd className="pd-sp-facts__value">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {chips.length > 0 && (
              <ul className="pd-sp-chips pd-cs-chips" aria-label="Services and technologies">
                {chips.slice(0, 10).map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </section>

      {study.metrics.length > 0 && (
        <section id="results" className="pd-surface pd-surface--dark pd-sp-section">
          <div className="pd-sp-wrap">
            <div className="pd-sp-head" data-reveal>
              <SectionHeading tone="dark" eyebrow="Results" title="What it" accent="achieved" />
            </div>
            <ul className="pd-sol-results">
              {study.metrics.map((metric, index) => (
                <li key={metric.label} className="pd-sol-result" data-reveal style={reveal(index)}>
                  <span className="pd-sol-result__value">{metric.value}</span>
                  <span className="pd-sol-result__label">{metric.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {(study.challenge || study.solution) && (
        <section className="pd-surface pd-surface--white pd-sp-section">
          <div className="pd-sp-wrap pd-cs-stories">
            {study.challenge && <Story section={study.challenge} tone="challenge" />}
            {study.solution && <Story section={study.solution} tone="solution" />}
          </div>
        </section>
      )}

      {study.body && (
        <article className="pd-surface pd-surface--soft pd-sp-section">
          <div className="pd-insight">
            <InsightBody body={study.body} />
          </div>
        </article>
      )}

      {study.gallery.length > 0 && (
        <section className="pd-surface pd-surface--white pd-sp-section">
          <div className="pd-sp-wrap">
            <div className="pd-sp-head" data-reveal>
              <SectionHeading eyebrow="Gallery" title="A closer" accent="look" />
            </div>
            <ul className="pd-cs-gallery">
              {study.gallery.map((src, index) => (
                <li key={src} data-reveal style={reveal(index, 2)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {study.testimonial && (
        <section className="pd-surface pd-surface--soft pd-sp-section">
          <div className="pd-sp-wrap">
            <figure className="pd-cs-quote" data-reveal>
              <blockquote>{study.testimonial.quote}</blockquote>
              {(study.testimonial.author || study.testimonial.role) && (
                <figcaption>
                  {study.testimonial.author && <strong>{study.testimonial.author}</strong>}
                  {study.testimonial.role && <span>{study.testimonial.role}</span>}
                </figcaption>
              )}
            </figure>
          </div>
        </section>
      )}

      <section className="pd-surface pd-surface--white pd-sp-section">
        <div className="pd-sp-wrap">
          {more.length > 0 && (
            <>
              <div className="pd-sol-closing__head" data-reveal>
                <SectionHeading align="left" eyebrow="Keep exploring" title="More case" accent="studies" />
                <Link href="/case-studies/" className="pd-btn pd-btn--dark max-md:hidden">
                  <span>All case studies</span>
                  <ButtonIcon />
                </Link>
              </div>
              <CaseStudyGrid studies={more} />
            </>
          )}
          <div className="pd-sol-cta" data-reveal>
            <div className="pd-sol-cta__glow" aria-hidden="true" />
            <div className="min-w-0">
              <h2 className="pd-sol-cta__title">Want results like these?</h2>
              <p className="pd-sol-cta__text">
                Tell me about your project, and I will come back to you with a clear plan and an honest estimate.
              </p>
            </div>
            <Link href="/#contact" className="pd-btn pd-sol-cta__btn">
              <span>Start a project</span>
              <ButtonIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

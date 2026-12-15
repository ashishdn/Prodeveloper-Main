import type { CSSProperties } from "react";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import InViewFlag from "@/components/InViewFlag";
import { SectionHeading } from "@/components/SectionHeading";
import InsightBody from "@/components/insights/InsightBody";
import ResponsiveImage from "@/components/insights/ResponsiveImage";
import { CheckIcon, splitAccent } from "@/components/services/page/parts";
import { formatDate, type CaseStudy, type CaseStudyCard, type CaseStudySection } from "@/lib/exprovia-content";
import { CaseStudyGrid } from "./CaseStudyCards";
import CaseStudyStory from "./CaseStudyStory";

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
 * Hero (dark, with the headline numbers) > the chapters, phase by phase
 * (white, see CaseStudyStory) > More case studies (soft).
 * Older case studies without chapters fall back to: Results (dark band)
 * > Challenge + Solution > The full story > Gallery > Client words.
 * Sections without data are left out. Styles: case-studies.css on top of
 * .pd-svd-* / .pd-sp-* / .pd-sol-*.
 */
export default function CaseStudyView({ study, more }: { study: CaseStudy; more: CaseStudyCard[] }) {
  const { lead, accent } = splitAccent(study.title, 2);
  const story = study.phases.length > 0;
  const chapters = study.phases.flatMap((phase) => phase.chapters);
  const preview = chapters.find((chapter) => chapter.blocks.some((block) => block.type === "chatDemo"));
  const firstChapter = chapters[0];
  const hasCta = chapters.some((chapter) => chapter.blocks.some((block) => block.type === "cta"));
  const facts = study.facts.length
    ? study.facts
    : [
        study.client && { label: "Client", value: study.client },
        study.industry && { label: "Industry", value: study.industry },
        study.duration && { label: "Delivery", value: study.duration },
        study.date && { label: "Completed", value: formatDate(study.date) },
      ].filter((fact): fact is { label: string; value: string } => Boolean(fact));
  const chips = [...study.services, ...study.tags].filter((item, i, all) => all.indexOf(item) === i);

  return (
    <>
      <section className="hero-bg pd-svd-hero pd-cs2-dhero">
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
                <li aria-current="page">{study.client || study.title}</li>
              </ol>
            </nav>
            <span className="pd-eyebrow pd-svd-hero__eyebrow">
              <span className="pd-eyebrow__dot" aria-hidden="true" />
              {study.eyebrow || study.industry || "Case study"}
            </span>
            {study.client && <p className="pd-cs2-dhero__client">{study.client}</p>}
            <h1 className="pd-svd-hero__title pd-sp-hero__title">
              {lead && <>{lead} </>}
              <span className="pd-svd-hero__accent">{accent}</span>
            </h1>
            {study.summary && <p className="pd-svd-hero__intro">{study.summary}</p>}
            <div className="pd-svd-hero__actions">
              {firstChapter ? (
                <a href={`#${firstChapter.id}`} className="pd-btn">
                  <span>Explore the case study</span>
                  <ButtonIcon direction="down" />
                </a>
              ) : (
                <Link href="/#contact" className="pd-btn">
                  <span>Start a similar project</span>
                  <ButtonIcon />
                </Link>
              )}
              {preview && (
                <a href={`#${preview.id}`} className="pd-btn pd-svd-ghost">
                  <span>See the product preview</span>
                  <ButtonIcon direction="down" />
                </a>
              )}
              {study.liveUrl && (
                <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="pd-btn pd-svd-ghost">
                  <span>Visit the live site</span>
                  <ButtonIcon />
                </a>
              )}
            </div>
            {story && study.metrics.length > 0 && (
              <div className="pd-cs2-dhero__results">
                <p className="pd-cs2-dhero__label">{study.demo ? "Modeled pilot results" : "Results"}</p>
                <dl>
                  {study.metrics.slice(0, 3).map((metric) => (
                    <div key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          {study.imageUrl && (
            <figure className="pd-cs2-dhero__media">
              <div className="pd-cs2-dhero__img">
                <ResponsiveImage
                  src={study.imageUrl}
                  alt={study.imageAlt}
                  sizes="(min-width: 1280px) 560px, (min-width: 1024px) 44vw, 100vw"
                  widths={[480, 800, 1200]}
                  eager
                />
                {study.demo && <span className="pd-cs2-card__demo">Demonstration project</span>}
              </div>
              {study.coverCaption && <figcaption>{study.coverCaption}</figcaption>}
            </figure>
          )}
        </div>

        {facts.length > 0 && (
          <dl className="pd-cs2-facts" aria-label="Project at a glance">
            {facts.map((fact) => (
              <div key={fact.label} data-wide={fact.value.length > 34 || undefined}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {chips.length > 0 && (
          <ul className="pd-sp-chips pd-cs-chips pd-cs2-chips" aria-label="Services and technologies">
            {chips.slice(0, 10).map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        )}
      </section>

      {story && <CaseStudyStory phases={study.phases} metrics={study.metrics} />}

      {!story && study.metrics.length > 0 && (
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
                  <ResponsiveImage src={src} alt="" sizes="(min-width: 768px) 50vw, 100vw" />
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

      {(more.length > 0 || !hasCta) && (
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
                <CaseStudyGrid studies={more} numbered={false} />
              </>
            )}
            {!hasCta && (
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
            )}
          </div>
        </section>
      )}
    </>
  );
}

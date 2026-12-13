import type { CSSProperties } from "react";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import { ApiIcon } from "@/components/services/page/ApiIcon";
import { ArrowIcon, CheckIcon, CrossIcon, SpHeading } from "@/components/services/page/parts";
import type { ServiceRef, SolutionCard, SolutionPage } from "@/lib/exprovia-content";
import { stepNumber } from "@/lib/service-details";

/*
 * The sections of a solution page (src/components/solutions/SolutionPageView).
 * Styles: src/styles/sections/solutions.css, on top of the shared .pd-sp-*
 * cards and headings in service-page.css.
 */

const reveal = (index: number, columns = 3) => ({ "--reveal-i": index % columns }) as CSSProperties;

/** What gets in the way today (white): the problems as numbered cards. */
export function SolutionChallenges({ challenges }: { challenges: SolutionPage["challenges"] }) {
  if (!challenges.items.length) return null;
  return (
    <section id="challenges" className="pd-surface pd-surface--white pd-sp-section">
      <div className="pd-sp-wrap">
        <SpHeading head={challenges} className="pd-sp-head" />
        <SpotlightArea as="ol" className="pd-sol-chal">
          {challenges.items.map((item, index) => (
            <li key={item.title} className="pd-sp-card pd-sol-chal__item" data-spotlight data-reveal style={reveal(index)}>
              <div className="pd-sol-chal__top">
                <span className="pd-sol-chal__mark" aria-hidden="true">
                  <CrossIcon className="size-3.5" />
                </span>
                <span className="pd-sol-chal__num" aria-hidden="true">
                  {stepNumber(index)}
                </span>
              </div>
              <h3 className="pd-sp-card__title">{item.title}</h3>
              {item.description && <p className="pd-sp-card__text">{item.description}</p>}
            </li>
          ))}
        </SpotlightArea>
      </div>
    </section>
  );
}

/** What we build (soft): every capability as an icon card. */
export function SolutionCapabilities({ capabilities }: { capabilities: SolutionPage["capabilities"] }) {
  if (!capabilities.items.length) return null;
  return (
    <section id="what-we-build" className="pd-surface pd-surface--soft pd-sp-section">
      <div className="pd-sp-wrap">
        <SpHeading head={capabilities} className="pd-sp-head" />
        <SpotlightArea className="pd-sol-caps">
          {capabilities.items.map((item, index) => (
            <article key={item.title} className="pd-sp-card pd-sol-cap" data-spotlight data-reveal style={reveal(index, 4)}>
              <span className="pd-sp-icon" aria-hidden="true">
                <ApiIcon name={item.icon} className="size-[22px]" />
              </span>
              <h3 className="pd-sp-card__title">{item.title}</h3>
              {item.description && <p className="pd-sp-card__text">{item.description}</p>}
            </article>
          ))}
        </SpotlightArea>
      </div>
    </section>
  );
}

/** How we deliver (white): the steps on a numbered track, with durations. */
export function SolutionProcess({ process }: { process: SolutionPage["process"] }) {
  if (!process.steps.length) return null;
  return (
    <section id="process" className="pd-surface pd-surface--white pd-sp-section">
      <div className="pd-sp-wrap">
        <SpHeading head={process} className="pd-sp-head" />
        <ol className="pd-sol-steps">
          {process.steps.map((step, index) => (
            <li key={step.title} className="pd-sol-step" data-reveal style={reveal(index, 4)}>
              <div className="pd-sol-step__top">
                <span className="pd-sol-step__num">{stepNumber(index)}</span>
                {step.duration && <span className="pd-sol-step__time">{step.duration}</span>}
              </div>
              <h3 className="pd-sol-step__title">{step.title}</h3>
              {step.description && <p className="pd-sol-step__text">{step.description}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Results (dark): what changes, and how it is measured. */
export function SolutionResults({ results }: { results: SolutionPage["results"] }) {
  if (!results.items.length) return null;
  return (
    <section id="results" className="pd-surface pd-surface--dark pd-sp-section">
      <div className="pd-sp-wrap">
        <SpHeading head={results} tone="dark" className="pd-sp-head" />
        <ul className="pd-sol-results">
          {results.items.map((item, index) => (
            <li key={`${item.value}-${item.label}`} className="pd-sol-result" data-reveal style={reveal(index)}>
              <span className="pd-sol-result__value">{item.value}</span>
              <span className="pd-sol-result__label">{item.label}</span>
            </li>
          ))}
        </ul>
        {results.note && <p className="pd-sp-note pd-sp-note--dark">{results.note}</p>}
      </div>
    </section>
  );
}

/** The services this solution is built from (white), linking to each. */
export function SolutionServices({ services }: { services: ServiceRef[] }) {
  if (!services.length) return null;
  return (
    <section id="services" className="pd-surface pd-surface--white pd-sp-section">
      <div className="pd-sp-wrap">
        <div className="pd-sp-head" data-reveal>
          <SectionHeading
            eyebrow="Services involved"
            title="Built from these"
            accent="services"
            description="Each part of this solution is one of our services. Open any of them for the full details."
          />
        </div>
        <SpotlightArea as="ul" className="pd-sol-svcs">
          {services.map((service, index) => (
            <li key={service.slug} className="pd-sp-card pd-sol-svc" data-spotlight data-reveal style={reveal(index)}>
              <span className="pd-sol-svc__cat">{service.category}</span>
              <Link href={`/services/${service.slug}/`} className="pd-sol-svc__link">
                {service.name}
              </Link>
              <span className="pd-sol-svc__go" aria-hidden="true">
                <ArrowIcon className="size-4" />
              </span>
            </li>
          ))}
        </SpotlightArea>
      </div>
    </section>
  );
}

/** One solution as a card that links to its page (related, listing). */
export function SolutionLinkCard({
  solution,
  badge,
  index,
  columns = 3,
}: {
  solution: SolutionCard;
  badge?: string;
  index: number;
  columns?: number;
}) {
  return (
    <article className="pd-sp-card pd-sol-card" data-spotlight data-reveal style={reveal(index, columns)}>
      <div className="pd-sol-card__top">
        <span className="pd-sp-icon" aria-hidden="true">
          <ApiIcon name={solution.icon} className="size-[22px]" />
        </span>
        {badge && <span className="pd-sol-card__badge">{badge}</span>}
      </div>
      <h3 className="pd-sp-card__title">
        <Link href={`/solutions/${solution.slug}/`} className="pd-sol-card__link">
          {solution.name}
        </Link>
      </h3>
      {solution.summary && <p className="pd-sp-card__text">{solution.summary}</p>}
      <span className="pd-sol-card__more" aria-hidden="true">
        Explore solution
        <ArrowIcon className="size-4" />
      </span>
    </article>
  );
}

/** Related solutions and the closing call to action (white). */
export function SolutionClosing({
  related,
  cta,
}: {
  related: SolutionCard[];
  cta: SolutionPage["cta"];
}) {
  const primary = cta.primary ?? { label: "Book a free consultation", href: "/#contact" };
  if (!related.length && !cta.heading) return null;
  return (
    <section className="pd-surface pd-surface--white pd-sp-section">
      <div className="pd-sp-wrap">
        {related.length > 0 && (
          <>
            <div className="pd-sol-closing__head" data-reveal>
              <SectionHeading
                align="left"
                eyebrow="Keep exploring"
                title="Related"
                accent="solutions"
                description="Other solutions that often go together with this one."
              />
              <Link href="/solutions/" className="pd-btn pd-btn--dark max-md:hidden">
                <span>All solutions</span>
                <ButtonIcon />
              </Link>
            </div>
            <SpotlightArea className="pd-sol-grid">
              {related.map((solution, index) => (
                <SolutionLinkCard key={solution.slug} solution={solution} index={index} />
              ))}
            </SpotlightArea>
          </>
        )}

        {cta.heading && (
          <div className="pd-sol-cta" data-reveal>
            <div className="pd-sol-cta__glow" aria-hidden="true" />
            <div className="min-w-0">
              <h2 className="pd-sol-cta__title">{cta.heading}</h2>
              {cta.text && <p className="pd-sol-cta__text">{cta.text}</p>}
              {cta.highlights.length > 0 && (
                <ul className="pd-sol-cta__points">
                  {cta.highlights.map((item) => (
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
            <Link href={primary.href} className="pd-btn pd-sol-cta__btn">
              <span>{primary.label}</span>
              <ButtonIcon />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

import type { CSSProperties } from "react";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SpotlightArea } from "@/components/Spotlight";
import { ArrowIcon } from "@/components/services/page/parts";
import type { CaseStudyCard } from "@/lib/exprovia-content";

const reveal = (index: number) => ({ "--reveal-i": index % 3 }) as CSSProperties;

/** Case study cards (also used for "more case studies" on a detail page). */
export function CaseStudyGrid({ studies }: { studies: CaseStudyCard[] }) {
  return (
    <SpotlightArea className="pd-insights pd-cs-grid">
      {studies.map((study, index) => {
        const meta = [study.industry, study.client].filter(Boolean);
        return (
          <article key={study.slug} className="pd-sp-card pd-insight-card pd-cs-card" data-spotlight data-reveal style={reveal(index)}>
            {study.imageUrl && (
              <span className="pd-insight-card__media">
                {/* Case study images can come from any host the API uses. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={study.imageUrl} alt="" loading="lazy" decoding="async" />
              </span>
            )}
            <div className="pd-insight-card__body">
              {meta.length > 0 && (
                <p className="pd-insight-card__meta">
                  {meta.map((item, i) => (
                    <span key={item} className={i === 0 ? "pd-insight-card__cat" : undefined}>
                      {item}
                    </span>
                  ))}
                </p>
              )}
              <h2 className="pd-sp-card__title">
                <Link href={`/case-studies/${study.slug}/`} className="pd-insight-card__link">
                  {study.title}
                </Link>
              </h2>
              {study.summary && <p className="pd-sp-card__text">{study.summary}</p>}
              {study.metrics.length > 0 && (
                <dl className="pd-cs-card__metrics">
                  {study.metrics.slice(0, 2).map((metric) => (
                    <div key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <span className="pd-sol-card__more" aria-hidden="true">
                Read case study
                <ArrowIcon className="size-4" />
              </span>
            </div>
          </article>
        );
      })}
    </SpotlightArea>
  );
}

/**
 * The case studies listing (white): the cards, or a short note when nothing
 * is published yet (or the list could not be loaded).
 */
export default function CaseStudyCards({ studies }: { studies: CaseStudyCard[] | null }) {
  return (
    <section className="pd-surface pd-surface--white pd-sp-section">
      <div className="pd-sp-wrap">
        {studies && studies.length > 0 ? (
          <CaseStudyGrid studies={studies} />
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

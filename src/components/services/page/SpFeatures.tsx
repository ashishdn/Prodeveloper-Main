import type { CSSProperties } from "react";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SpotlightArea } from "@/components/Spotlight";
import type { Link as CtaLink, ServicePage } from "@/lib/service-page";
import { ApiIcon } from "./ApiIcon";
import { SpHeading } from "./parts";

const reveal = (index: number) => ({ "--reveal-i": index % 2 }) as CSSProperties;

/**
 * What's included (white). Large screens: a sticky heading with a call to
 * action on the left, the features as a 2-column grid on the right.
 */
export default function SpFeatures({
  features,
  cta,
  surface = "white",
}: {
  features: ServicePage["features"];
  cta?: CtaLink;
  /** Background, so the page can keep light sections alternating. */
  surface?: "white" | "soft";
}) {
  if (!features.items.length) return null;
  return (
    <section id="whats-included" className={`pd-surface pd-surface--${surface} pd-sp-section`}>
      <div className="pd-sp-wrap pd-sp-split">
        <div className="pd-sp-split__aside">
          <SpHeading head={features} align="left" />
          <Link href={cta?.href ?? "/#contact"} className="pd-btn pd-btn--dark mt-9">
            <span>{cta?.label ?? "Book a free consultation"}</span>
            <ButtonIcon />
          </Link>
        </div>

        <SpotlightArea className="pd-sp-features">
          {features.items.map((item, index) => (
            <article key={item.title} className="pd-sp-card pd-sp-feature" data-spotlight data-reveal style={reveal(index)}>
              <span className="pd-sp-icon" aria-hidden="true">
                <ApiIcon name={item.icon} className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="pd-sp-card__title">{item.title}</h3>
                <p className="pd-sp-card__text">{item.description}</p>
              </div>
            </article>
          ))}
        </SpotlightArea>
      </div>
    </section>
  );
}

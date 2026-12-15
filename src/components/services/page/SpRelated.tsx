import type { CSSProperties } from "react";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import type { RelatedService } from "@/lib/service-page";
import { ArrowIcon } from "./parts";

const SHOWN = 6;
const reveal = (index: number) => ({ "--reveal-i": index % 3 }) as CSSProperties;

/** The other services in this service's API category (white). */
export default function SpRelated({
  services,
  surface = "white",
}: {
  services: RelatedService[];
  surface?: "white" | "soft";
}) {
  if (!services.length) return null;
  return (
    <section className={`pd-surface pd-surface--${surface} pd-svd-related`}>
      <div className="pd-svd-related__inner">
        <div className="pd-svd-related__head" data-reveal>
          <SectionHeading
            align="left"
            eyebrow="Keep exploring"
            title="Related"
            accent="services"
            description="Other services that often go together with this one."
          />
          <Link href="/services/" className="pd-btn pd-btn--dark max-md:hidden">
            <span>View all services</span>
            <ButtonIcon />
          </Link>
        </div>

        <SpotlightArea className="pd-svd-related__grid">
          {services.slice(0, SHOWN).map((service, index) => (
            <article key={service.slug} className="pd-svd-rel" data-spotlight data-reveal style={reveal(index)}>
              <span className="pd-sp-rel__num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="pd-svd-rel__title">
                <Link href={`/services/${service.slug}/`}>{service.title}</Link>
              </h3>
              <p className="pd-svd-rel__text">{service.description}</p>
              <span className="pd-svd-rel__more" aria-hidden="true">
                View service
                <ArrowIcon className="size-4" />
              </span>
            </article>
          ))}
        </SpotlightArea>

        <Link href="/services/" className="pd-btn pd-btn--dark mt-10 md:hidden">
          <span>View all services</span>
          <ButtonIcon />
        </Link>
      </div>
    </section>
  );
}

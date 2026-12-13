import Link from "next/link";
import Image from "next/image";
import type { ServiceCardData } from "@/lib/service-card";
import { ButtonIcon } from "./ButtonIcon";
import ServiceProcessPicker from "./ServiceProcessPicker";

// Service card (home and /services): a dark card that holds everything about
// the service: summary, what's included and a process to step through.
// Styles: src/styles/sections/services.css
// Hover never moves or resizes the card itself (that makes it flicker under
// a resting pointer): only its ring, shadow and the cursor spotlight change.

export function ServiceGrid({
  service,
  index,
  cardLinkLabel = "Explore Service",
}: {
  service: ServiceCardData;
  index: number;
  cardLinkLabel?: string;
}) {
  const pillars = service.pillars ?? [];
  const process = service.process ?? [];

  return (
    <article className="service-item pd-svc" data-spotlight>
      {service.image && (
        <Image className="pd-svc__mark" src={service.image} sizes="220px" alt="" width={220} height={220} loading="lazy" />
      )}

      <div className="pd-svc__head">
        <span className="pd-svc__icon">
          {service.image && (
            <Image src={service.image} sizes="30px" alt="" width={30} height={30} loading="lazy" />
          )}
        </span>
        <span className="pd-svc__num" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="pd-svc__title">
        <Link href={service.href}>{service.title}</Link>
      </h3>
      <p className="pd-svc__summary">{service.summary ?? service.description}</p>

      {pillars.length > 0 && (
        <ul className="pd-svc__pillars" aria-label="What's included">
          {pillars.map((pillar) => (
            <li key={pillar.label + pillar.text} className="pd-svc__pillar">
              <span className="pd-svc__pillar-label">{pillar.label}</span>
              <span className="pd-svc__pillar-text">{pillar.text}</span>
            </li>
          ))}
        </ul>
      )}

      <ServiceProcessPicker steps={process} />

      <div className="pd-svc__actions">
        <Link href={service.href} className="pd-btn pd-btn--sm" tabIndex={-1} aria-hidden="true">
          <span>{cardLinkLabel}</span>
          <ButtonIcon />
        </Link>
        <Link href="/#contact" className="pd-svc__link">
          Start a project
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  );
}

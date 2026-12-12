import Link from "next/link";
import Image from "next/image";
import type { ServiceCardData } from "@/lib/service-card";
import { ButtonIcon } from "./ButtonIcon";

// Service cards (home and /services). Styles: src/styles/sections/services.css
// Hover never moves or resizes a card itself (that makes it flicker under a
// resting pointer): only its border, shadow and inner pieces change.

function Tick() {
  return (
    <span className="pd-svc__tick" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}

function ServiceIcon({ src }: { src?: string }) {
  return (
    <span className="pd-svc__icon">
      {src && <Image src={src} sizes="30px" alt="" width={30} height={30} loading="lazy" />}
    </span>
  );
}

export function ServiceGrid({
  service,
  index,
  cardLinkLabel = "Explore Service",
  variant = "card",
  className = "",
}: {
  service: ServiceCardData;
  index: number;
  cardLinkLabel?: string;
  /** "feature": the wide dark card with the process steps (home, Full Stack). */
  variant?: "card" | "feature";
  className?: string;
}) {
  const highlights = service.highlights ?? [];
  const steps = service.steps ?? [];

  if (variant === "feature") {
    return (
      <Link
        href={service.href}
        className={`service-item pd-svc pd-svc--feature ${className}`}
        data-spotlight
      >
        <span className="pd-svc__grid-bg" aria-hidden="true" />
        <div className="pd-svc__feature">
          <div className="pd-svc__main">
            <div className="pd-svc__top">
              <ServiceIcon src={service.image} />
              <span className="pd-svc__kicker">Featured service</span>
            </div>
            <h3 className="pd-svc__title">{service.title}</h3>
            <p className="pd-svc__desc">{service.description}</p>
            {highlights.length > 0 && (
              <ul className="pd-svc__pills" aria-label="What's included">
                {highlights.map((item) => (
                  <li key={item}>
                    <Tick />
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <div className="pd-svc__actions">
              <span className="pd-btn">
                <span>{cardLinkLabel}</span>
                <ButtonIcon />
              </span>
            </div>
          </div>

          {steps.length > 0 && (
            <div className="pd-svc__aside">
              <div className="pd-svc__process">
                <div className="pd-svc__process-head">
                  <p className="pd-svc__process-title">How I build it</p>
                  <span className="pd-svc__process-count">{steps.length} steps</span>
                </div>
                <ol className="pd-svc__steps">
                  {steps.map((step) => (
                    <li key={step} className="pd-svc__step">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </Link>
    );
  }

  return (
    <Link href={service.href} className={`service-item pd-svc ${className}`} data-spotlight>
      <div className="pd-svc__top">
        <ServiceIcon src={service.image} />
        <span className="pd-svc__num" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="pd-svc__title">{service.title}</h3>
      <p className="pd-svc__desc">{service.description}</p>
      {highlights.length > 0 && (
        <>
          <p className="pd-svc__label" aria-hidden="true">
            What&apos;s included
          </p>
          <ul className="pd-svc__list" aria-label="What's included">
            {highlights.map((item) => (
              <li key={item}>
                <Tick />
                {item}
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="pd-svc__foot">
        <span className="pd-svc__cta">
          {cardLinkLabel}
          {steps.length > 0 && <span className="pd-svc__meta">· {steps.length}-step process</span>}
        </span>
        <span className="pd-svc__arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

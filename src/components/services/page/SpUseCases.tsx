import type { CSSProperties } from "react";
import { SpotlightArea } from "@/components/Spotlight";
import type { ServicePage } from "@/lib/service-page";
import { stepNumber } from "@/lib/service-details";
import { ApiIcon } from "./ApiIcon";
import { SpHeading } from "./parts";

const reveal = (index: number) => ({ "--reveal-i": index % 3 }) as CSSProperties;

/** Use cases (soft): a 3-column grid of cards with icon, text and example chips. */
export default function SpUseCases({
  useCases,
  surface = "soft",
}: {
  useCases: ServicePage["useCases"];
  surface?: "white" | "soft";
}) {
  if (!useCases.items.length) return null;
  return (
    <section id="use-cases" className={`pd-surface pd-surface--${surface} pd-sp-section`}>
      <div className="pd-sp-wrap">
        <SpHeading head={useCases} className="pd-sp-head" />

        <SpotlightArea className="pd-sp-cases">
          {useCases.items.map((item, index) => (
            <article key={item.title} className="pd-sp-card pd-sp-case" data-spotlight data-reveal style={reveal(index)}>
              <div className="pd-sp-case__top">
                <span className="pd-sp-icon" aria-hidden="true">
                  <ApiIcon name={item.icon} className="size-[22px]" />
                </span>
                <span className="pd-sp-case__num" aria-hidden="true">
                  {stepNumber(index)}
                </span>
              </div>
              <h3 className="pd-sp-card__title">{item.title}</h3>
              <p className="pd-sp-card__text">{item.description}</p>
              {item.examples.length > 0 && (
                <ul className="pd-sp-chips" aria-label="Examples">
                  {item.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </SpotlightArea>
      </div>
    </section>
  );
}

import type { CSSProperties } from "react";
import { SpotlightArea } from "@/components/Spotlight";
import type { ServicePage } from "@/lib/service-page";
import { ApiIcon } from "./ApiIcon";
import { SpHeading } from "./parts";

const reveal = (index: number) => ({ "--reveal-i": index }) as CSSProperties;

/** Security & governance (white): heading, then the controls as 4 cards. */
export default function SpTrust({
  trust,
  surface = "white",
}: {
  trust: ServicePage["trust"];
  surface?: "white" | "soft";
}) {
  if (!trust.items.length) return null;
  return (
    <section id="security" className={`pd-surface pd-surface--${surface} pd-sp-section`}>
      <div className="pd-sp-wrap">
        <SpHeading head={trust} className="pd-sp-head" />
        <SpotlightArea className="pd-sp-trust">
          {trust.items.map((item, index) => (
            <article key={item.title} className="pd-sp-card pd-sp-trust__item" data-spotlight data-reveal style={reveal(index)}>
              <span className="pd-sp-icon" aria-hidden="true">
                <ApiIcon name={item.icon} className="size-[22px]" />
              </span>
              <h3 className="pd-sp-card__title">{item.title}</h3>
              <p className="pd-sp-card__text">{item.description}</p>
            </article>
          ))}
        </SpotlightArea>
      </div>
    </section>
  );
}

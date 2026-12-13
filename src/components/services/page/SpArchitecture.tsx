import type { CSSProperties } from "react";
import InViewFlag from "@/components/InViewFlag";
import type { ServicePage } from "@/lib/service-page";
import { stepNumber } from "@/lib/service-details";
import { SpHeading } from "./parts";

const reveal = (index: number) => ({ "--reveal-i": index }) as CSSProperties;

/**
 * How it works (dark): the stages as a row of cards joined by a line along
 * which a light pulse travels, left to right (top to bottom on phones). The
 * pulse pauses while the section is off screen and for reduced motion.
 */
export default function SpArchitecture({ architecture }: { architecture: ServicePage["architecture"] }) {
  const { stages } = architecture;
  if (!stages.length) return null;
  return (
    <section id="how-it-works" className="pd-surface pd-surface--dark pd-sp-section pd-sp-flow">
      <InViewFlag />
      <div className="pd-sp-wrap">
        <SpHeading head={architecture} tone="dark" className="pd-sp-head" />

        <ol className="pd-sp-flow__stages" style={{ "--stages": stages.length } as CSSProperties}>
          {stages.map((stage, index) => (
            <li key={stage.title} className="pd-sp-flow__stage" data-reveal style={reveal(index)}>
              <span className="pd-sp-flow__node" aria-hidden="true">
                {stepNumber(index)}
              </span>
              <div className="pd-sp-flow__card">
                {stage.label && <p className="pd-sp-flow__label">{stage.label}</p>}
                <h3 className="pd-sp-flow__title">{stage.title}</h3>
                {stage.items.length > 0 && (
                  <ul className="pd-sp-flow__items">
                    {stage.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        {architecture.note && <p className="pd-sp-note pd-sp-note--dark">{architecture.note}</p>}
      </div>
    </section>
  );
}

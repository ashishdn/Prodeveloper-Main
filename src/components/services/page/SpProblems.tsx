import type { CSSProperties } from "react";
import type { ServicePage } from "@/lib/service-page";
import { ArrowIcon, CheckIcon, CrossIcon, SpHeading } from "./parts";

const reveal = (index: number) => ({ "--reveal-i": index }) as CSSProperties;

/**
 * The challenge (white): each row sets the problem today against the result
 * after the service. Hovering a row lights its "after" side.
 */
export default function SpProblems({ problems }: { problems: ServicePage["problems"] }) {
  if (!problems.items.length) return null;
  return (
    <section id="challenge" className="pd-surface pd-surface--white pd-sp-section">
      <div className="pd-sp-wrap">
        <SpHeading head={problems} className="pd-sp-head" />

        <div className="pd-sp-compare">
          <div className="pd-sp-compare__labels" aria-hidden="true">
            <span className="pd-sp-compare__label" data-side="before">
              <CrossIcon className="size-3.5" />
              {problems.labels.before}
            </span>
            <span />
            <span className="pd-sp-compare__label" data-side="after">
              <CheckIcon className="size-3.5" />
              {problems.labels.after}
            </span>
          </div>

          <ol className="pd-sp-compare__rows">
            {problems.items.map((item, index) => (
              <li key={item.before || item.after} className="pd-sp-compare__row" data-reveal style={reveal(index)}>
                <p className="pd-sp-compare__cell" data-side="before">
                  <span className="pd-sp-compare__mark" aria-hidden="true">
                    <CrossIcon className="size-3.5" />
                  </span>
                  <span>
                    <span className="sr-only">{problems.labels.before}: </span>
                    {item.before}
                  </span>
                </p>
                <span className="pd-sp-compare__arrow" aria-hidden="true">
                  <ArrowIcon className="size-4" />
                </span>
                <p className="pd-sp-compare__cell" data-side="after">
                  <span className="pd-sp-compare__mark" aria-hidden="true">
                    <CheckIcon className="size-3.5" />
                  </span>
                  <span>
                    <span className="sr-only">{problems.labels.after}: </span>
                    {item.after}
                  </span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

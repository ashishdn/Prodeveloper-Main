"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { ServicePage } from "@/lib/service-page";
import { stepNumber } from "@/lib/service-details";
import { ApiIcon } from "./ApiIcon";
import { CheckIcon, SpHeading } from "./parts";

/**
 * Process (soft). A timeline board: one row per step with its bar across the
 * weeks (steps without fixed weeks sit in an "Ongoing" column). Choosing a row
 * (click, hover with a mouse, or arrow keys) shows that step's description
 * and deliverables in the panel beside it (below on smaller screens).
 */
export default function SpProcess({ process }: { process: ServicePage["process"] }) {
  const { steps } = process;
  const [at, setAt] = useState(0);
  const baseId = useId();
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  if (!steps.length) return null;

  const weeks = Math.max(0, ...steps.map((step) => step.weeks?.[1] ?? 0));
  const ongoing = steps.some((step) => !step.weeks);
  const columns = weeks + (ongoing ? 1 : 0);
  const current = Math.min(at, steps.length - 1);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const keys: Record<string, number> = {
      ArrowDown: current + 1, ArrowRight: current + 1, ArrowUp: current - 1, ArrowLeft: current - 1, Home: 0, End: steps.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + steps.length) % steps.length;
    setAt(next);
    rows.current[next]?.focus();
  }

  return (
    <section id="process" className="pd-surface pd-surface--soft pd-sp-section">
      <div className="pd-sp-wrap">
        <SpHeading head={process} className="pd-sp-head" />

        <div className="pd-sp-plan" data-reveal style={{ "--cols": Math.max(columns, 1) } as CSSProperties}>
          <div className="pd-sp-plan__board">
            {columns > 0 && (
              <div className="pd-sp-plan__ruler" aria-hidden="true">
                <span className="pd-sp-plan__ruler-gap" />
                <span className="pd-sp-plan__ruler-weeks">
                  {Array.from({ length: weeks }, (_, index) => (
                    <span key={index}>W{index + 1}</span>
                  ))}
                  {ongoing && <span>Ongoing</span>}
                </span>
              </div>
            )}

            <div role="tablist" aria-orientation="vertical" aria-label="Process steps" className="pd-sp-plan__rows">
              {steps.map((item, index) => {
                const from = item.weeks?.[0] ?? columns;
                const to = item.weeks?.[1] ?? columns;
                return (
                  <button
                    key={item.title}
                    ref={(node) => {
                      rows.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${index}`}
                    aria-controls={`${baseId}-panel-${index}`}
                    aria-selected={index === current}
                    tabIndex={index === current ? 0 : -1}
                    className="pd-sp-plan__row"
                    data-done={index < current || undefined}
                    onClick={() => setAt(index)}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setAt(index);
                    }}
                    onKeyDown={onKeyDown}
                  >
                    <span className="pd-sp-plan__step">
                      <span className="pd-sp-plan__num">{stepNumber(index)}</span>
                      <span className="min-w-0">
                        <span className="pd-sp-plan__name">{item.title}</span>
                        {item.timing && <span className="pd-sp-plan__timing">{item.timing}</span>}
                      </span>
                    </span>
                    {columns > 0 && (
                      <span className="pd-sp-plan__track" aria-hidden="true">
                        <span
                          className="pd-sp-plan__bar"
                          data-ongoing={!item.weeks || undefined}
                          style={{ gridColumn: `${from} / ${to + 1}` }}
                        />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pd-sp-plan__detail">
            {/* Every step is rendered, stacked in one grid cell: the panel
                keeps the height of the longest step, so choosing another
                step only cross-fades and nothing around it moves. */}
            <div className="pd-sp-plan__stack pd-sp-swap">
              {steps.map((item, index) => {
                const active = index === current;
                return (
                  <div
                    key={item.title}
                    role="tabpanel"
                    id={`${baseId}-panel-${index}`}
                    aria-labelledby={`${baseId}-tab-${index}`}
                    aria-hidden={!active}
                    inert={!active}
                    data-active={active || undefined}
                    className="pd-sp-plan__detail-body"
                  >
                    <div className="pd-sp-plan__detail-top">
                      <span className="pd-sp-icon pd-sp-icon--solid" aria-hidden="true">
                        <ApiIcon name={item.icon} className="size-[22px]" />
                      </span>
                      <span className="pd-sp-plan__meta">
                        <span>
                          Step {stepNumber(index)} of {stepNumber(steps.length - 1)}
                        </span>
                        {item.timing && <span className="pd-sp-plan__pill">{item.timing}</span>}
                      </span>
                    </div>
                    <h3 className="pd-sp-plan__detail-title">{item.title}</h3>
                    {item.description && <p className="pd-sp-plan__detail-text">{item.description}</p>}
                    {item.deliverables.length > 0 && (
                      <>
                        <p className="pd-sp-plan__deliver-label">Deliverables</p>
                        <ul className="pd-sp-plan__deliver">
                          {item.deliverables.map((deliverable) => (
                            <li key={deliverable}>
                              <span className="pd-svd-panel__check" aria-hidden="true">
                                <CheckIcon className="size-3" />
                              </span>
                              {deliverable}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="pd-sp-plan__nav">
              <button type="button" onClick={() => setAt((current - 1 + steps.length) % steps.length)} aria-label="Previous step">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
              <span className="pd-sp-plan__dots" aria-hidden="true">
                {steps.map((item, index) => (
                  <span key={item.title} data-on={index === current || undefined} />
                ))}
              </span>
              <button type="button" onClick={() => setAt((current + 1) % steps.length)} aria-label="Next step">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

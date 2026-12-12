"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { trackSpotlight } from "@/components/Spotlight";
import { processSteps } from "./steps";

const count = processSteps.length;
const pad = (value: number) => String(value).padStart(2, "0");

/** Where a step sits relative to the one being read. */
type Phase = "done" | "active" | "upcoming";
const phaseOf = (index: number, active: number): Phase =>
  index < active ? "done" : index === active ? "active" : "upcoming";

function Glyph({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/**
 * Live "Step 03 / 06" card for the sticky column. Every value is stacked in
 * one grid cell and only the current one is shown, so changing steps slides
 * the text without changing the card's size. Purely visual: the list itself
 * carries the content for assistive tech.
 */
function ProgressCard({ active }: { active: number }) {
  return (
    <div className="pd-process__status" aria-hidden="true">
      <div className="pd-process__status-head">
        <span className="pd-process__status-icon">
          {processSteps.map((step, index) => (
            <span key={step.title} data-phase={phaseOf(index, active)}>
              <Glyph>{step.icon}</Glyph>
            </span>
          ))}
        </span>
        <span className="pd-process__status-copy">
          <span className="pd-process__status-label">
            Step{" "}
            <span className="pd-process__ticker pd-process__status-num">
              {processSteps.map((step, index) => (
                <span key={step.title} data-phase={phaseOf(index, active)}>
                  {pad(index + 1)}
                </span>
              ))}
            </span>{" "}
            <span className="pd-process__status-total">/ {pad(count)}</span>
          </span>
          <span className="pd-process__ticker pd-process__status-title">
            {processSteps.map((step, index) => (
              <span key={step.title} data-phase={phaseOf(index, active)}>
                {step.title}
              </span>
            ))}
          </span>
        </span>
      </div>
      <span className="pd-process__bar">
        {processSteps.map((step, index) => (
          <span
            key={step.title}
            data-on={index <= active || undefined}
            data-current={index === active || undefined}
          />
        ))}
      </span>
    </div>
  );
}

/**
 * Process layout: sticky intro + progress card on the left, the step list on
 * a rail on the right. The active step is the last one whose node has passed
 * the middle of the viewport. Each step owns the stretch of rail from its
 * node down to the next node, and an IntersectionObserver whose root reaches
 * from far above the page down to that middle line reports which stretches
 * have started. A jump of any size flips at least one stretch, so the state
 * can never go stale. The rail's fill is a CSS scroll-driven animation (see
 * process.css), so nothing runs per frame in JavaScript.
 */
export default function ProcessTimeline({
  intro,
  cta,
}: {
  intro: ReactNode;
  cta: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reached = new Set<number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = Number((entry.target as HTMLElement).dataset.track);
          if (entry.isIntersecting) reached.add(index);
          else reached.delete(index);
        }
        setActive(reached.size ? Math.max(...reached) : 0);
      },
      { rootMargin: "100000px 0px -50% 0px" },
    );

    list
      .querySelectorAll<HTMLElement>("[data-track]")
      .forEach((track) => observer.observe(track));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="pd-process__layout">
      {/* Entrance reveal: its own fixed-length scroll range in process.css,
          not data-reveal. This wrapper is as tall as the whole list (the
          sticky column needs the room), so data-reveal's percentage range
          would run ~2.5x slower than the first card beside it. The reveal
          also stays off the sticky column itself, whose view timeline
          Chrome stretches by the sticky travel. */}
      <div className="pd-process__side">
        <div className="pd-process__aside">
          {intro}
          <ProgressCard active={active} />
          <div className="pd-process__cta pd-process__cta--aside">{cta}</div>
        </div>
      </div>

      {/* role="list": Safari drops list semantics under list-style: none. */}
      <ol
        ref={listRef}
        role="list"
        className="pd-process__list"
        onPointerMove={trackSpotlight}
      >
        {processSteps.map((step, index) => (
          <li
            key={step.title}
            className="pd-process__step"
            data-phase={phaseOf(index, active)}
            data-reveal
          >
            <span className="pd-process__track" data-track={index} aria-hidden="true">
              <span className="pd-process__fill" />
            </span>
            <span className="pd-process__node" aria-hidden="true">
              <span>{pad(index + 1)}</span>
            </span>
            <article className="pd-process__card" data-spotlight>
              <span className="pd-process__icon" aria-hidden="true">
                <Glyph>{step.icon}</Glyph>
              </span>
              <h3 className="pd-process__title">{step.title}</h3>
              <div className="pd-process__body">
                <p className="pd-process__desc">{step.description}</p>
                <ul
                  role="list"
                  className="pd-process__chips"
                  aria-label={`${step.title} deliverables`}
                >
                  {step.deliverables.map((item) => (
                    <li key={item}>
                      <Glyph>
                        <path d="M20 6 9 17l-5-5" />
                      </Glyph>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ol>

      <div className="pd-process__cta pd-process__cta--end" data-reveal>
        {cta}
      </div>
    </div>
  );
}

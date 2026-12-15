"use client";

import { useId, useState, type KeyboardEvent } from "react";
import type { CaseStudyBlock } from "@/lib/exprovia-content";

type ChatDemo = Extract<CaseStudyBlock, { type: "chatDemo" }>;

/**
 * The product preview of a case study: pick a scenario (tabs) and read the
 * sample conversation and what the system does behind it. Sample data from
 * the API, shown as sent.
 */
export default function CaseStudyChatDemo({ demo }: { demo: ChatDemo }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const scenario = demo.scenarios[active] ?? demo.scenarios[0];

  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = demo.scenarios.length - 1;
    const next =
      event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div className="pd-cs-demo">
      <div className="pd-cs-demo__bar">
        <p className="pd-cs-demo__title">{demo.title || demo.assistantName}</p>
        {demo.badge && <span className="pd-cs-pill">{demo.badge}</span>}
      </div>
      <div className="pd-cs-demo__tabs" role="tablist" aria-label="Scenarios">
        {demo.scenarios.map((item, index) => (
          <button
            key={item.name}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            className="pd-cs-demo__tab"
            onClick={() => setActive(index)}
            onKeyDown={(event) => move(event, index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="pd-cs-demo__panel">
        <div className="pd-cs-chat" aria-live="polite">
          <p className="pd-cs-chat__msg pd-cs-chat__msg--user">{scenario.question}</p>
          <div className="pd-cs-chat__msg pd-cs-chat__msg--bot">
            <span className="pd-cs-chat__name">{demo.assistantName}</span>
            <p>{scenario.answer}</p>
            {scenario.source && <span className="pd-cs-chat__source">{scenario.source}</span>}
          </div>
        </div>
        {scenario.steps.length > 0 && (
          <div className="pd-cs-demo__steps">
            <p className="pd-cs-label">{scenario.title || "Behind the answer"}</p>
            <ol>
              {scenario.steps.map((step, index) => (
                <li key={step}>
                  <span aria-hidden="true">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}

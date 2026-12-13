"use client";

// A service's process as numbered steps on a rail. Hovering a step with a
// mouse, tapping it or focusing it shows that step's explanation below; every
// explanation shares one grid cell, so the box never changes height.
// Styles: src/styles/sections/services.css (.pd-steps)

import { useState, type CSSProperties } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

export default function ServiceProcessPicker({
  steps,
  title = "How it works",
}: {
  steps: { title: string; text: string }[];
  title?: string;
}) {
  const [at, setAt] = useState(0);
  if (!steps.length) return null;

  return (
    <div className="pd-steps">
      <p className="pd-steps__title">
        {title} · {steps.length} steps
      </p>
      <ol className="pd-steps__dots" style={{ "--steps": steps.length, "--at": at } as CSSProperties}>
        {steps.map((step, index) => (
          <li key={step.title}>
            <button
              type="button"
              className="pd-steps__dot"
              aria-label={`Step ${index + 1}: ${step.title}`}
              aria-pressed={index === at}
              data-done={index < at ? "" : undefined}
              onClick={() => setAt(index)}
              onFocus={() => setAt(index)}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setAt(index);
              }}
            >
              {pad(index + 1)}
            </button>
          </li>
        ))}
      </ol>
      <div className="pd-steps__detail" aria-live="polite">
        {steps.map((step, index) => (
          <p
            key={step.title}
            className="pd-steps__text"
            data-on={index === at ? "" : undefined}
            aria-hidden={index !== at}
          >
            <strong>
              <span>Step {pad(index + 1)}</span> · {step.title}
            </strong>
            {step.text}
          </p>
        ))}
      </div>
    </div>
  );
}

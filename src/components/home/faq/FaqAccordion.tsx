"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { trackSpotlight } from "@/components/Spotlight";

export type FaqEntry = { id: string; question: string; answer: string };

/** Plus that folds into a minus: its vertical bar turns flat as the icon spins. */
function PlusMinus() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 12h14" />
      <path className="pd-faq__icon-bar" d="M12 5v14" />
    </svg>
  );
}

const NAV_KEYS = new Set(["ArrowDown", "ArrowUp", "Home", "End"]);

/**
 * Numbered FAQ accordion for the home page. One answer is open at a time (the
 * first by default) and clicking the open question closes it again. Heights
 * animate in CSS (grid-template-rows 0fr -> 1fr), so nothing is measured in
 * JS. Arrow Up/Down, Home and End move focus between the questions.
 * Styles: src/styles/sections/faq.css
 */
export default function FaqAccordion({
  items,
  start = 0,
  openFirst = true,
}: {
  items: readonly FaqEntry[];
  /** Numbers continue from here (the FAQ page splits one list into topics). */
  start?: number;
  /** Open the first answer on load. */
  openFirst?: boolean;
}) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(openFirst ? (items[0]?.id ?? null) : null);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!NAV_KEYS.has(event.key)) return;
    const list = event.currentTarget.closest("ol");
    if (!list) return;
    const triggers = Array.from(
      list.querySelectorAll<HTMLButtonElement>(".pd-faq__trigger"),
    );
    const index = triggers.indexOf(event.currentTarget);
    const last = triggers.length - 1;
    let next = index;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else if (event.key === "ArrowDown") next = index >= last ? 0 : index + 1;
    else next = index <= 0 ? last : index - 1;
    event.preventDefault();
    triggers[next]?.focus();
  };

  return (
    <ol className="pd-faq__list" onPointerMove={trackSpotlight}>
      {items.map((item, index) => {
        const open = item.id === openId;
        const triggerId = `${baseId}-question-${index}`;
        const panelId = `${baseId}-answer-${index}`;

        return (
          <li
            key={item.id}
            className="pd-faq__item"
            data-open={open || undefined}
            data-reveal
          >
            <div className="pd-faq__card" data-spotlight>
              <h3 className="pd-faq__heading">
                <button
                  id={triggerId}
                  type="button"
                  className="pd-faq__trigger"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpenId((current) => (current === item.id ? null : item.id))
                  }
                  onKeyDown={onKeyDown}
                >
                  <span className="pd-faq__label">
                    <span className="pd-faq__num" aria-hidden="true">
                      {String(start + index + 1).padStart(2, "0")}
                    </span>
                    <span className="pd-faq__question">{item.question}</span>
                  </span>
                  <span className="pd-faq__icon" aria-hidden="true">
                    <PlusMinus />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="pd-faq__panel"
                inert={!open}
              >
                <div className="pd-faq__panel-inner">
                  <p className="pd-faq__answer">{item.answer}</p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

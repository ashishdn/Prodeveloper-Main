"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Link from "next/link";
import type { ServicePage } from "@/lib/service-page";
import { ApiIcon } from "./ApiIcon";
import { ArrowIcon, SpHeading } from "./parts";

/**
 * Channels & integrations (white). Large screens: the groups as a vertical
 * tab list on the left, the chosen group's tools on the right; smaller
 * screens: the tabs scroll sideways above the panel. Below: the note and the
 * "Don't see your tool?" card.
 * Tabs follow the ARIA pattern: arrows, Home and End move between them.
 */
export default function SpIntegrations({ integrations }: { integrations: ServicePage["integrations"] }) {
  const { groups } = integrations;
  const [at, setAt] = useState(0);
  const baseId = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  if (!groups.length) return null;
  const current = Math.min(at, groups.length - 1);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const keys: Record<string, number> = {
      ArrowDown: current + 1, ArrowRight: current + 1, ArrowUp: current - 1, ArrowLeft: current - 1, Home: 0, End: groups.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + groups.length) % groups.length;
    setAt(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="integrations" className="pd-surface pd-surface--white pd-sp-section">
      <div className="pd-sp-wrap">
        <SpHeading head={integrations} className="pd-sp-head" />

        <div className="pd-sp-int" data-reveal>
          <div role="tablist" aria-orientation="vertical" aria-label="Integration groups" className="pd-sp-int__tabs">
            {groups.map((item, index) => (
              <button
                key={item.title}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                aria-controls={`${baseId}-panel-${index}`}
                aria-selected={index === current}
                tabIndex={index === current ? 0 : -1}
                className="pd-sp-int__tab"
                onClick={() => setAt(index)}
                onKeyDown={onKeyDown}
              >
                <span className="pd-sp-int__tab-icon" aria-hidden="true">
                  <ApiIcon name={item.icon} className="size-[18px]" />
                </span>
                <span className="pd-sp-int__tab-title">{item.title}</span>
                <span className="pd-sp-int__tab-count">{item.items.length}</span>
              </button>
            ))}
          </div>

          {/* Every group is rendered, stacked in one grid cell: the panel is
              as tall as the longest group, so switching tabs only cross-fades
              and nothing below moves. */}
          <div className="pd-sp-int__panel pd-sp-swap">
            {groups.map((item, index) => {
              const active = index === current;
              return (
                <div
                  key={item.title}
                  role="tabpanel"
                  id={`${baseId}-panel-${index}`}
                  aria-labelledby={`${baseId}-tab-${index}`}
                  aria-hidden={!active}
                  inert={!active}
                  tabIndex={active ? 0 : -1}
                  data-active={active || undefined}
                  className="pd-sp-int__body"
                >
                  <p className="pd-sp-int__kicker">
                    {String(index + 1).padStart(2, "0")} / {String(groups.length).padStart(2, "0")}
                  </p>
                  <h3 className="pd-sp-int__title">{item.title}</h3>
                  {item.description && <p className="pd-sp-int__desc">{item.description}</p>}
                  <ul className="pd-sp-int__tools">
                    {item.items.map((tool, toolIndex) => (
                      <li key={tool.name} className="pd-sp-int__tool" style={{ "--i": toolIndex } as CSSProperties}>
                        <span className="pd-sp-int__tool-icon" aria-hidden="true">
                          <ApiIcon name={tool.icon} className="size-[18px]" />
                        </span>
                        {tool.name}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {(integrations.note || integrations.custom) && (
          <div className="pd-sp-int__foot">
            {integrations.note && <p className="pd-sp-note">{integrations.note}</p>}
            {integrations.custom && (
              <div className="pd-sp-int__custom">
                <div className="min-w-0">
                  <p className="pd-sp-int__custom-title">{integrations.custom.heading}</p>
                  {integrations.custom.description && (
                    <p className="pd-sp-int__custom-text">{integrations.custom.description}</p>
                  )}
                </div>
                {integrations.custom.link && (
                  <Link href={integrations.custom.link.href} className="pd-sp-int__custom-link">
                    {integrations.custom.link.label}
                    <ArrowIcon className="size-4" />
                  </Link>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

import Image from "next/image";
import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { getProjectTech } from "@/lib/project-card";
import { CaseIcon } from "./icons";
import type { CaseStudyModel } from "./model";
import type { Surface } from "./CaseStudySections";
import { logoFor } from "./logos";
import { toolNote } from "./stack-notes";
import { toolFlow } from "./tools";

const reveal = (index: number) => ({ "--reveal-i": index % 3 }) as CSSProperties;
const pad = (value: number) => String(value).padStart(2, "0");

/*
 * Every plugin and integration on the site (WordPress plugin_list), grouped
 * by purpose (tools.ts) and laid out as one flow in the order a visitor
 * meets them: building the pages, capturing and following up enquiries,
 * selling, support and trust, then measuring, search, speed and security.
 * Each stage is a card in a 3-column grid (2 on tablets, 1 on phones) so the
 * whole set fits on one screen; each tool has a line on what it does
 * (stack-notes.ts). Hidden when the project lists none.
 */
export default function CaseStudyTools({ study, surface }: { study: CaseStudyModel; surface: Surface }) {
  if (!study.tools.length) return null;
  const flow = toolFlow(study.toolGroups);

  return (
    <section
      id="integrations"
      className={`pd-surface pd-surface--${surface} pd-case-tools px-6 py-20 md:py-28 lg:py-32`}
    >
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Plugins & integrations"
          title="What each tool does on"
          accent={study.name}
          description={`${study.tools.length} ${study.tools.length === 1 ? "tool" : "tools"} in ${flow.length} ${flow.length === 1 ? "stage" : "stages"}, in the order a visitor meets them: from the pages they see to what keeps the site measured, fast and safe.`}
        />

        <ol className="pd-case-tflow" aria-label={`Plugins and integrations on ${study.name}`}>
          {flow.map((group, index) => (
            <li key={group.id} className="pd-case-tflow__step" data-reveal style={reveal(index)}>
              <article className="pd-case-tflow__card">
                <header className="pd-case-tflow__head">
                  <div className="pd-case-tflow__top">
                    <span className="pd-case-tflow__icon" aria-hidden="true">
                      <CaseIcon name={group.icon} />
                    </span>
                    <span className="pd-case-tflow__count">
                      {group.tools.length} {group.tools.length === 1 ? "tool" : "tools"}
                    </span>
                  </div>
                  <p className="pd-case-tflow__stage">
                    <span>{pad(index + 1)}</span>
                    {group.stage}
                  </p>
                  <h3 className="pd-case-tflow__title">{group.title}</h3>
                  <p className="pd-case-tflow__text">{group.text}</p>
                </header>
                <ul className="pd-case-tflow__tools">
                  {group.tools.map((tool) => {
                    const logo = logoFor(tool) ?? getProjectTech(tool)?.logo;
                    const note = toolNote(tool);
                    return (
                      <li key={tool} className="pd-case-tflow__tool">
                        <span className="pd-case-tflow__mark" data-logo={logo ? "" : undefined} aria-hidden="true">
                          {logo ? (
                            <Image src={logo} alt="" width={18} height={18} sizes="18px" />
                          ) : (
                            <CaseIcon name={group.icon} />
                          )}
                        </span>
                        <span className="pd-case-tflow__tool-body">
                          <span className="pd-case-tflow__tool-name">{tool}</span>
                          {note && <span className="pd-case-tflow__tool-note">{note}</span>}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

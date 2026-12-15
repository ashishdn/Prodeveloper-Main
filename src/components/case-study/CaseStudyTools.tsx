import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import { CaseIcon } from "./icons";
import type { CaseStudyModel } from "./model";
import type { Surface } from "./CaseStudySections";

const reveal = (index: number) => ({ "--reveal-i": index % 3 }) as CSSProperties;

/*
 * Every plugin and integration on the site (WordPress plugin_list), grouped
 * by what the tool is for (see tools.ts). Hidden when the project lists none.
 */
export default function CaseStudyTools({ study, surface }: { study: CaseStudyModel; surface: Surface }) {
  if (!study.tools.length) return null;
  return (
    <section
      id="integrations"
      className={`pd-surface pd-surface--${surface} pd-case-tools px-6 py-20 md:py-28 lg:py-32`}
    >
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Plugins & integrations"
          title="The tools behind"
          accent={study.name}
          description={`${study.tools.length} ${study.tools.length === 1 ? "tool" : "tools"} set up on the site, grouped by what each one does.`}
        />

        <SpotlightArea className="pd-case-tools__grid">
          {study.toolGroups.map((group, index) => (
            <article
              key={group.id}
              className="pd-case-card pd-case-tools__card"
              data-spotlight
              data-reveal
              style={reveal(index)}
            >
              <div className="pd-case-tools__head">
                <span className="pd-case-tools__icon" aria-hidden="true">
                  <CaseIcon name={group.icon} />
                </span>
                <h3 className="pd-case-tools__title">{group.title}</h3>
                <span className="pd-case-tools__count" aria-label={`${group.tools.length} tools`}>
                  {group.tools.length}
                </span>
              </div>
              <p className="pd-case-tools__text">{group.text}</p>
              <ul className="pd-case-tools__list">
                {group.tools.map((tool) => (
                  <li key={tool}>
                    <CaseIcon name="check" strokeWidth={2.6} />
                    {tool}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </SpotlightArea>
      </div>
    </section>
  );
}

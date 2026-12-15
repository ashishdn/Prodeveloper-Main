import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { CaseIcon, type CaseIconName } from "./icons";
import type { CaseStudyModel } from "./model";
import type { Surface } from "./CaseStudySections";

const reveal = (index: number) => ({ "--reveal-i": index % 4 }) as CSSProperties;

type Layer = { id: string; label: string; icon: CaseIconName; content: ReactNode };

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="pd-case-stack__chips">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/*
 * How the site is built: the platform, theme / framework, technologies and
 * plugins as the layers of one stack (top to bottom), beside a few counts.
 * Every value comes from the project's WordPress data; a layer without data
 * is left out.
 */
export default function CaseStudyStack({ study, surface }: { study: CaseStudyModel; surface: Surface }) {
  const layers: Layer[] = [];
  if (study.platforms.length) {
    layers.push({ id: "platform", label: "Platform", icon: "globe", content: <Chips items={study.platforms} /> });
  }
  if (study.themes.length) {
    layers.push({ id: "theme", label: "Theme / framework", icon: "layout", content: <Chips items={study.themes} /> });
  }
  if (study.techs.length) {
    layers.push({
      id: "tech",
      label: "Technologies",
      icon: "code",
      content: (
        <ul className="pd-case-stack__chips">
          {study.techs.map((tech) => (
            <li key={tech.label}>
              {tech.logo && <Image src={tech.logo} alt="" width={16} height={16} sizes="16px" />}
              {tech.label}
            </li>
          ))}
        </ul>
      ),
    });
  }
  if (study.tools.length) {
    layers.push({
      id: "tools",
      label: "Plugins & integrations",
      icon: "workflow",
      content: (
        <a href="#integrations" className="pd-case-stack__link">
          {study.tools.length} {study.tools.length === 1 ? "tool" : "tools"} in {study.toolGroups.length}{" "}
          {study.toolGroups.length === 1 ? "group" : "groups"}
          <CaseIcon name="arrowRight" />
        </a>
      ),
    });
  }
  if (layers.length < 2) return null;

  const stats = [
    { value: study.features.length, label: study.features.length === 1 ? "Feature area" : "Feature areas" },
    { value: study.tools.length, label: study.tools.length === 1 ? "Plugin or integration" : "Plugins & integrations" },
    { value: study.techs.length, label: study.techs.length === 1 ? "Technology" : "Technologies" },
  ].filter((stat) => stat.value > 0);

  return (
    <section
      id="stack"
      className={`pd-surface pd-surface--${surface} pd-case-stack px-6 py-20 md:py-28 lg:py-32`}
    >
      <div className="relative mx-auto grid max-w-7xl pd-case-stack__grid">
        <div className="pd-case-stack__intro">
          <SectionHeading
            align="left"
            eyebrow="Tech stack"
            title="How the site"
            accent="is built"
            description={`The platform, theme, technologies and tools behind ${study.name}, from the foundation up.`}
          />
          {(stats.length > 0 || study.sizes.length > 0) && (
            <dl className="pd-case-stack__stats" data-reveal>
              {study.sizes.length > 0 && (
                <div className="pd-case-stack__stat pd-case-stack__stat--size">
                  <dt>Project size</dt>
                  <dd>{study.sizes.join(" / ")}</dd>
                </div>
              )}
              {stats.map((stat) => (
                <div key={stat.label} className="pd-case-stack__stat">
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <ol className="pd-case-stack__layers" aria-label={`Technology stack of ${study.name}`}>
          {layers.map((layer, index) => (
            <li key={layer.id} className="pd-case-stack__layer" data-reveal style={reveal(index)}>
              <span className="pd-case-stack__icon" aria-hidden="true">
                <CaseIcon name={layer.icon} />
              </span>
              <div className="pd-case-stack__body">
                <p className="pd-case-stack__label">
                  <span className="pd-case-stack__step">{String(index + 1).padStart(2, "0")}</span>
                  {layer.label}
                </p>
                {layer.content}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

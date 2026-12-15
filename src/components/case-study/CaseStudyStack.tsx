import Image from "next/image";
import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { CaseIcon } from "./icons";
import type { CaseStudyModel, StackItem } from "./model";
import type { Surface } from "./CaseStudySections";

const reveal = (index: number) => ({ "--reveal-i": index % 4 }) as CSSProperties;
const pad = (value: number) => String(value).padStart(2, "0");

function StackCard({ item, index }: { item: StackItem; index: number }) {
  const { note } = item;
  return (
    <li className="pd-case-stack2__item" data-reveal style={reveal(index)}>
      <span className="pd-case-stack2__num" aria-hidden="true">
        {pad(index + 1)}
      </span>
      <article className="pd-case-stack2__card">
        <header className="pd-case-stack2__head">
          <span className="pd-case-stack2__mark" data-logo={item.logo ? "" : undefined} aria-hidden="true">
            {item.logo ? (
              <Image src={item.logo} alt="" width={26} height={26} sizes="26px" />
            ) : (
              <CaseIcon name={item.icon} />
            )}
          </span>
          <div>
            <p className="pd-case-stack2__layer">{item.layer}</p>
            <h3 className="pd-case-stack2__name">{item.label}</h3>
          </div>
        </header>
        {note ? (
          <>
            <p className="pd-case-stack2__summary">{note.summary}</p>
            <div className="pd-case-stack2__detail" data-pair={note.over ? "" : undefined}>
              <div className="pd-case-stack2__why">
                <p className="pd-case-stack2__label">
                  <CaseIcon name="bulb" />
                  Why it was used
                </p>
                <p>{note.why}</p>
              </div>
              {note.over && (
                <div className="pd-case-stack2__over">
                  <p className="pd-case-stack2__label">
                    <CaseIcon name="split" />
                    Compared with
                    {note.over.names.map((name) => (
                      <span key={name} className="pd-case-stack2__alt">
                        {name}
                      </span>
                    ))}
                  </p>
                  <p>{note.over.text}</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <p className="pd-case-stack2__summary">
            {item.id.startsWith("theme-")
              ? "The theme that sets the page layouts, typography and styles across the site."
              : item.id.startsWith("platform-")
                ? "The platform the whole site runs on."
                : "Part of the technology the site is built with."}
          </p>
        )}
      </article>
    </li>
  );
}

/*
 * The tech stack, foundation first: platform, theme or builder, then the
 * technologies, each as a numbered card with what it is, why it suits the
 * project and how it compares with the usual alternatives (stack-notes.ts).
 * Beside it: the project size and a link to the plugins.
 */
export default function CaseStudyStack({ study, surface }: { study: CaseStudyModel; surface: Surface }) {
  if (!study.stackItems.length) return null;

  return (
    <section id="stack" className={`pd-surface pd-surface--${surface} pd-case-stack px-6 py-20 md:py-28 lg:py-32`}>
      <div className="relative mx-auto grid max-w-7xl pd-case-stack__grid">
        <div className="pd-case-stack__intro">
          <SectionHeading
            align="left"
            eyebrow="Tech stack"
            title="What it is built with,"
            accent="and why"
            description={`Every layer behind ${study.name}, from the foundation up: what each one does and why it was the right fit over the usual alternatives.`}
          />
          {study.sizes.length > 0 && (
            <dl className="pd-case-stack__stats" data-reveal>
              {study.sizes.length > 0 && (
                <div className="pd-case-stack__stat pd-case-stack__stat--size">
                  <dt>Project size</dt>
                  <dd>{study.sizes.join(" / ")}</dd>
                </div>
              )}
            </dl>
          )}
          {study.tools.length > 0 && (
            <a href="#integrations" className="pd-case-stack__link" data-reveal>
              {study.tools.length === 1
                ? "See the plugin or integration"
                : `See the ${study.tools.length} plugins & integrations`}
              <CaseIcon name="arrowRight" />
            </a>
          )}
        </div>

        <ol className="pd-case-stack2" aria-label={`Technology stack of ${study.name}`}>
          {study.stackItems.map((item, index) => (
            <StackCard key={item.id} item={item} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}

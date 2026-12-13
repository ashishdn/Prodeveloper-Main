import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import type { CaseStudyContent } from "@/data/case-studies";
import { CaseIcon, type CaseIconName } from "./icons";

export type Surface = "soft" | "white";

const reveal = (index: number) => ({ "--reveal-i": index }) as CSSProperties;

/* ---------- The story: owner-written blocks from src/data/case-studies.ts ---------- */

export function CaseStudyStory({
  story,
  name,
  surface,
}: {
  story: CaseStudyContent;
  name: string;
  surface: Surface;
}) {
  type Block = { title: string; icon: CaseIconName; text?: string; list?: string[] };
  const allBlocks: Block[] = [
    { title: "The challenge", icon: "flag", text: story.challenge },
    { title: "The solution", icon: "bulb", text: story.solution },
    { title: "The results", icon: "trending", list: story.results?.filter((item) => item.trim()) },
  ];
  const blocks = allBlocks.filter((block) => block.text?.trim() || block.list?.length);

  return (
    <section className={`pd-surface pd-surface--${surface} pd-case-story px-6 py-20 md:py-28 lg:py-32`}>
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading eyebrow="The story" title="Challenge, solution and" accent="results" />

        {blocks.length > 0 && (
          <SpotlightArea className="pd-case-story__grid">
            {blocks.map((block, index) => (
              <article
                key={block.title}
                className="pd-case-card pd-case-story__card"
                data-spotlight
                data-reveal
                style={reveal(index)}
              >
                <span className="pd-case-card__icon">
                  <CaseIcon name={block.icon} />
                </span>
                <h3 className="pd-case-card__title">{block.title}</h3>
                {block.text && <p className="pd-case-card__text">{block.text}</p>}
                {block.list && (
                  <ul className="pd-case-story__results" aria-label={`${name} results`}>
                    {block.list.map((item) => (
                      <li key={item}>
                        <CaseIcon name="check" strokeWidth={2.4} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </SpotlightArea>
        )}
      </div>
    </section>
  );
}

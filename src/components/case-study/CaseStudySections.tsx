import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import { processSteps } from "@/components/home/process/steps";
import type { CaseStudyContent } from "@/data/case-studies";
import { normalizeImageSource } from "@/lib/project-card";
import { CaseIcon, type CaseIconName } from "./icons";
import type { CaseStudyModel } from "./model";

export type Surface = "soft" | "white";

const reveal = (index: number) => ({ "--reveal-i": index }) as CSSProperties;
const pad = (value: number) => String(value).padStart(2, "0");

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
        <div className="pd-case-story__intro">
          <SectionHeading align="left" eyebrow="The story" title="About the" accent="project" />
          {story.overview?.trim() && (
            <p className="pd-case-story__overview" data-reveal>
              {story.overview}
            </p>
          )}
        </div>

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

/* ---------- What I delivered: platform, features and launch ---------- */

export function CaseStudyDelivered({ study, surface }: { study: CaseStudyModel; surface: Surface }) {
  return (
    <section
      id="delivered"
      className={`pd-surface pd-surface--${surface} pd-case-delivered px-6 py-20 md:py-28 lg:py-32`}
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-case-delivered__head">
          <SectionHeading
            align="left"
            eyebrow="The build"
            title="What I"
            accent="delivered"
            description={`The platform, features and integrations that make up the ${study.name} website.`}
          />
          {study.techs.length > 0 && (
            <ul className="pd-case-delivered__logos" aria-label="Built with">
              {study.techs.map((tech) => (
                <li key={tech.label}>
                  <span className="pd-case-delivered__logo" aria-hidden="true">
                    {tech.logo ? (
                      <Image src={tech.logo} alt="" width={20} height={20} sizes="20px" />
                    ) : (
                      <CaseIcon name="code" strokeWidth={2.2} />
                    )}
                  </span>
                  {tech.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <SpotlightArea className="pd-case-delivered__grid">
          {study.deliverables.map((item, index) => (
            <article
              key={item.title}
              className="pd-case-card"
              data-spotlight
              data-reveal
              style={reveal(index % 3)}
            >
              <span className="pd-case-card__icon">
                <CaseIcon name={item.icon} />
              </span>
              <h3 className="pd-case-card__title">{item.title}</h3>
              {item.text && <p className="pd-case-card__text">{item.text}</p>}
            </article>
          ))}
        </SpotlightArea>
      </div>
    </section>
  );
}

/* ---------- Gallery: owner-supplied extra screenshots ---------- */

export function CaseStudyGallery({
  images,
  name,
  surface,
}: {
  images: string[];
  name: string;
  surface: Surface;
}) {
  return (
    <section className={`pd-surface pd-surface--${surface} pd-case-gallery px-6 py-20 md:py-28 lg:py-32`}>
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading eyebrow="Gallery" title="A closer" accent="look" />
        <ul className="pd-case-gallery__grid">
          {images.map((src, index) => (
            <li key={src} className="pd-case-gallery__item" data-reveal style={reveal(index % 2)}>
              <Image
                src={normalizeImageSource(src)}
                alt={`${name} screenshot ${index + 1}`}
                fill
                sizes="(max-width: 767px) 92vw, 620px"
                className="pd-case-gallery__img"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- How projects like this are built (generic process strip) ---------- */

export function CaseStudyProcess({ surface }: { surface: Surface }) {
  return (
    <section className={`pd-surface pd-surface--${surface} pd-case-process px-6 py-20 md:py-28 lg:py-32`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-case-process__head">
          <SectionHeading
            align="left"
            eyebrow="How it's built"
            title="How projects like this"
            accent="come together"
            description="Every website follows the same clear process, so you always know what's happening, what's next and what you'll receive."
          />
          <Link href="/#process" className="pd-btn pd-btn--dark">
            <span>See the full process</span>
            <ButtonIcon />
          </Link>
        </div>

        <ol className="pd-case-process__steps">
          {processSteps.map((step, index) => (
            <li key={step.title} className="pd-case-step" data-reveal style={reveal(index)}>
              <span className="pd-case-step__marker" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  {step.icon}
                </svg>
              </span>
              <span className="pd-case-step__num">Step {pad(index + 1)}</span>
              <h3 className="pd-case-step__title">{step.title}</h3>
              <p className="pd-case-step__text">{step.deliverables.join(" · ")}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

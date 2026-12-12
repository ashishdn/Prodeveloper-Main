import Image from "next/image";
import { ButtonIcon } from "@/components/ButtonIcon";
import { plainText } from "@/lib/plain-text";
import { getProjectCardContent, getProjectWebsiteUrl } from "@/lib/project-card";
import type { ProjectResponse } from "@/services/projects";
import { ShowcaseCardImage } from "./ShowcaseCardImage";

const MAX_CHIPS = 4;

function CodeGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    </svg>
  );
}

export default function SelectedWorkCard({
  project,
  variant = "home",
  kind = "project",
  demoTagNames,
}: {
  project: ProjectResponse;
  variant?: "home" | "showcase";
  kind?: "project" | "demo";
  demoTagNames?: Record<number, string>;
}) {
  const showcase = variant === "showcase";
  const title = plainText(project.title.rendered);
  const href = getProjectWebsiteUrl(project);
  const media = project._embedded?.["wp:featuredmedia"]?.[0];
  const image = project.project_data?.featured_image || media?.source_url;
  const embeddedDemoTags = project._embedded?.["wp:term"]
    ?.flat()
    .filter((term) => term.taxonomy === "demo-tags")
    .map((term) => term.name);
  const mappedDemoTags = project["demo-tags"]
    ?.map((id) => demoTagNames?.[id])
    .filter((label): label is string => Boolean(label));
  const tags = project.tag_list ??
    (showcase ? mappedDemoTags ?? embeddedDemoTags : undefined) ??
    [];

  const card = getProjectCardContent(project.title.rendered, tags, {
    href,
    fallbackKicker: kind === "demo" ? "Website template" : "Client project",
  });
  const chips = [
    ...card.techs.map((tech) => ({ ...tech, tech: true })),
    ...(card.techs.length < 2
      ? card.features.map((label) => ({ label, logo: undefined, tech: false }))
      : []),
  ];
  const extra = chips.length - MAX_CHIPS;
  const cta = kind === "demo" ? "View Live Demo" : "Visit Live Site";

  return (
    <div
      className={`portfolio-item pd-project ${showcase ? "pd-project--light" : "pd-project--dark"}`}
      data-spotlight
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="pd-project__media"
      >
        <span className="pd-project__chrome">
          <span className="pd-project__dots">
            <i />
            <i />
            <i />
          </span>
          {card.domain && <span className="pd-project__url">{card.domain}</span>}
        </span>
        <span className="image-box pd-project__shot">
          {showcase ? (
            <ShowcaseCardImage
              key={project.id}
              sources={[project.project_data?.featured_image, media?.source_url]}
              width={media?.media_details?.width ?? 890}
              height={media?.media_details?.height ?? 2560}
              alt={title}
            />
          ) : (
            image && (
              <Image
                width={media?.media_details?.width ?? 890}
                height={media?.media_details?.height ?? 2560}
                src={image}
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 600px"
                alt={title}
                className="scroll-img w-full h-auto object-top transition-transform duration-[8s] ease-in-out"
                loading="lazy"
              />
            )
          )}
          <span className="pd-project__live">
            <span className="pd-project__pulse" />
            Live
          </span>
        </span>
      </a>

      <div className="pd-project__body">
        <p className="pd-project__kicker">{card.kicker}</p>
        <h3 className="pd-project__title">{card.name}</h3>
        <p className="pd-project__desc">{card.description}</p>

        {chips.length > 0 && (
          <ul className="pd-project__stack" aria-label={card.techs.length ? "Built with" : "Highlights"}>
            {chips.slice(0, MAX_CHIPS).map((chip) => (
              <li key={chip.label} className="pd-chip">
                {chip.tech && (
                  <span className="pd-chip__logo">
                    {chip.logo ? (
                      <Image src={chip.logo} alt="" width={16} height={16} sizes="16px" />
                    ) : (
                      <CodeGlyph />
                    )}
                  </span>
                )}
                {chip.label}
              </li>
            ))}
            {extra > 0 && <li className="pd-chip pd-chip--more">+{extra}</li>}
          </ul>
        )}

        <div className="pd-project__footer">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="pd-btn pd-btn--sm"
            aria-label={`${cta}: ${card.name} (opens in a new tab)`}
          >
            <span>{cta}</span>
            <ButtonIcon />
          </a>
        </div>
      </div>
    </div>
  );
}

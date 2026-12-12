import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import { CheckIcon, MissionIcon, VisionIcon, principleIcons } from "./mission/icons";

// Mission & Vision: sits between the dark hero and Services. A centred
// heading, two equal statement cards (Mission on white, Vision on deep
// brand green) with gradient borders, numbered kickers and a large faint
// watermark icon, and the four core values in one divided band underneath.
// Styles: src/styles/sections/mission.css

const reveal = (index: number) => ({ "--reveal-i": index }) as CSSProperties;

const logo = (slug: string) => `/assets/menu/icons/${slug}.webp`;

const platforms = [
  { label: "WordPress", src: logo("wordpress-website-development") },
  { label: "Shopify", src: logo("shopify-website-development") },
  { label: "Webflow", src: logo("webflow-website-development") },
  { label: "Wix", src: logo("wix-website-development") },
  { label: "Next.js", src: logo("full-stack-web-application-development-next-js") },
];

type Card = {
  key: "mission" | "vision";
  label: string;
  sub: string;
  icon: ReactNode;
  statement: ReactNode;
  points: string[];
  footLabel: string;
  foot: ReactNode;
};

const cards: Card[] = [
  {
    key: "mission",
    label: "My Mission",
    sub: "Why I build",
    icon: <MissionIcon />,
    statement: (
      <>
        To give every business a <strong>fast, secure, conversion-ready website</strong> on
        the platform that fits it best, and keep it running long after launch.
      </>
    ),
    points: [
      "Landing pages to online stores",
      "The right platform for your goals",
      "Updates, security and support",
    ],
    footLabel: "Platforms",
    foot: (
      <ul className="pd-mv-card__logos" aria-label="Platforms I build on">
        {platforms.map((platform) => (
          <li key={platform.label} title={platform.label}>
            <Image src={platform.src} alt={platform.label} width={18} height={18} sizes="18px" />
          </li>
        ))}
      </ul>
    ),
  },
  {
    key: "vision",
    label: "My Vision",
    sub: "Where it's heading",
    icon: <VisionIcon />,
    statement: (
      <>
        A web where every small and growing business gets the{" "}
        <strong>speed, automation and polish</strong> of the big brands, without the
        enterprise complexity.
      </>
    ),
    points: [
      "Big-brand polish, sized for small teams",
      "CRM and automation for the busywork",
      "Simple to run, ready to scale",
    ],
    footLabel: "Focus",
    foot: (
      <ul className="pd-mv-card__tags">
        <li>Performance</li>
        <li>Automation</li>
        <li>Scalability</li>
      </ul>
    ),
  },
];

const values: { key: keyof typeof principleIcons; title: string; text: string }[] = [
  {
    key: "performance",
    title: "Performance first",
    text: "Lean code, optimized assets and healthy Core Web Vitals from the first line.",
  },
  {
    key: "craft",
    title: "Pixel-perfect craft",
    text: "Figma designs turned into clean, responsive builds, right down to the pixel.",
  },
  {
    key: "communication",
    title: "Clear communication",
    text: "Straight answers, regular updates and delivery on the agreed dates.",
  },
  {
    key: "growth",
    title: "Built to grow",
    text: "CRM integrations, automation and scalable code that grow with your business.",
  },
];

export default function MissionVision() {
  return (
    <section
      id="mission"
      className="pd-surface pd-surface--soft pd-mission px-6 py-16 md:py-24 lg:py-28"
    >
      <div className="relative mx-auto max-w-7xl">
        <div data-reveal>
          <SectionHeading
            eyebrow="Mission & Vision"
            title="The Purpose Behind"
            accent="Every Build"
            description="Every project I take on starts with the same purpose and points toward the same future. Here’s why I build websites, and where that work is heading."
            className="mb-12 md:mb-16"
          />
        </div>

        <SpotlightArea className="pd-mv">
          <div className="pd-mv__cards">
            {cards.map((card, index) => (
              <article
                key={card.key}
                className={`pd-mv-card pd-mv-card--${card.key}`}
                data-spotlight
                data-reveal
                style={reveal(index)}
              >
                <span className="pd-mv-card__mark" aria-hidden="true">
                  {card.icon}
                </span>
                <p className="pd-mv-card__kicker" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {card.sub}
                </p>
                <header className="pd-mv-card__head">
                  <span className="pd-mv-card__icon" aria-hidden="true">
                    {card.icon}
                  </span>
                  <h3 className="pd-mv-card__label">{card.label}</h3>
                </header>

                <p className="pd-mv-card__statement">{card.statement}</p>

                <ul className="pd-mv-card__points">
                  {card.points.map((point) => (
                    <li key={point}>
                      <span className="pd-mv-card__check" aria-hidden="true">
                        <CheckIcon />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="pd-mv-card__foot">
                  <span className="pd-mv-card__foot-label">{card.footLabel}</span>
                  {card.foot}
                </div>
              </article>
            ))}
          </div>

          <ul className="pd-mv-values" aria-label="Core values">
            {values.map((value, index) => (
              <li
                key={value.key}
                className="pd-mv-value"
                data-spotlight
                data-reveal="fade"
                style={reveal(index)}
              >
                <span className="pd-mv-value__top" aria-hidden="true">
                  <span className="pd-mv-value__icon">{principleIcons[value.key]}</span>
                  <span className="pd-mv-value__num">{String(index + 1).padStart(2, "0")}</span>
                </span>
                <h3 className="pd-mv-value__title">{value.title}</h3>
                <p className="pd-mv-value__text">{value.text}</p>
              </li>
            ))}
          </ul>
        </SpotlightArea>
      </div>
    </section>
  );
}

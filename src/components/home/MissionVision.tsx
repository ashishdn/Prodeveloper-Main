import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import branding from "@/data/branding.json";
import { CheckIcon, principleIcons } from "./mission/icons";

// Mission & Vision: sits between the dark hero and Services. An editorial
// split: the intro and a signed motto on the left (sticky on desktop), the
// Mission and Vision statements stacked in one white panel on the right, and
// the four working principles as a single divided band underneath.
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

type Statement = {
  key: "mission" | "vision";
  index: string;
  label: string;
  kicker: string;
  statement: ReactNode;
  points: { text: string; platforms?: boolean }[];
};

const statements: Statement[] = [
  {
    key: "mission",
    index: "01",
    label: "Mission",
    kicker: "Why I build",
    statement: (
      <>
        To give every business a{" "}
        <strong className="pd-mission__hl">fast, secure, conversion-ready website</strong>{" "}
        on the platform that fits it best, and keep it running long after launch.
      </>
    ),
    points: [
      { text: "Landing pages to online stores" },
      { text: "Updates, security and support" },
      { text: "The right platform for your goals", platforms: true },
    ],
  },
  {
    key: "vision",
    index: "02",
    label: "Vision",
    kicker: "Where it's heading",
    statement: (
      <>
        A web where every small and growing business gets the{" "}
        <strong className="pd-mission__hl">speed, automation and polish</strong> of the
        big brands, without any of the enterprise complexity.
      </>
    ),
    points: [
      { text: "Big-brand polish, sized for small teams" },
      { text: "CRM and automation for the busywork" },
      { text: "Simple to run, ready to scale" },
    ],
  },
];

const principles: {
  key: keyof typeof principleIcons;
  title: string;
  text: string;
}[] = [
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
    text: "Straight answers, regular updates and delivery on the dates we agree.",
  },
  {
    key: "growth",
    title: "Built to grow",
    text: "CRM integrations, automation and scalable code that grow with your business.",
  },
];

function PlatformLogos() {
  return (
    <span className="pd-mission__logos">
      {platforms.map((platform) => (
        <span key={platform.label} className="pd-mission__logo" data-label={platform.label}>
          <Image src={platform.src} alt={platform.label} width={18} height={18} sizes="18px" />
        </span>
      ))}
    </span>
  );
}

function Signature() {
  return (
    <figure className="pd-mission__sign">
      <blockquote className="pd-mission__motto">
        <p>Driven by Logic, Defined by Performance.</p>
      </blockquote>
      <figcaption className="pd-mission__author">
        <span className="pd-mission__avatar">
          <Image
            src={branding.portrait}
            alt=""
            width={56}
            height={56}
            sizes="56px"
          />
        </span>
        <span className="pd-mission__who">
          <span className="pd-mission__name">Nizam Uddin</span>
          <span className="pd-mission__role">Founder &amp; Lead Developer, ProDeveloper</span>
        </span>
      </figcaption>
    </figure>
  );
}

function StatementBlock({ item }: { item: Statement }) {
  return (
    <article
      className={`pd-mission__block pd-mission__block--${item.key}`}
      data-spotlight
    >
      <span className="pd-mission__num" data-num={item.index} aria-hidden="true">
        {item.index}
      </span>

      <div className="pd-mission__copy">
        <h3 className="pd-mission__label">
          {item.label}{" "}
          <span className="pd-mission__kicker">{item.kicker}</span>
        </h3>

        <p className="pd-mission__statement">{item.statement}</p>

        <ul className="pd-mission__points">
          {item.points.map((point) => (
            <li key={point.text} className="pd-mission__point">
              <span className="pd-mission__check">
                <CheckIcon />
              </span>
              <span className="pd-mission__point-text">
                {point.text}
                {point.platforms && <PlatformLogos />}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function MissionVision() {
  return (
    <section
      id="mission"
      className="pd-surface pd-surface--soft pd-mission px-6 py-16 md:py-24 lg:py-24"
    >
      <div className="relative mx-auto max-w-7xl">
        <SpotlightArea className="pd-mission__layout">
          {/* Own grid, so the sticky intro stops at the end of the panel. */}
          <div className="pd-mission__top">
            <div className="pd-mission__intro">
              <div data-reveal>
                <SectionHeading
                  align="left"
                  eyebrow="Mission & Vision"
                  title="The Purpose Behind"
                  accent="Every Build"
                  description="Every project I take on starts with the same purpose and points toward the same future. Here's why I build websites, and where that work is heading."
                  className="pd-mission__heading"
                />
              </div>
              <div data-reveal style={reveal(1)}>
                <Signature />
              </div>
            </div>

            <div className="pd-mission__panel" data-reveal>
              {statements.map((item) => (
                <StatementBlock key={item.key} item={item} />
              ))}
            </div>
          </div>

          <div className="pd-mission__principles">
            <p className="pd-mission__caption" data-reveal="fade">
              Principles I work by
            </p>
            <ul className="pd-mission__band">
              {principles.map((principle, index) => (
                <li
                  key={principle.key}
                  className="pd-mission__cell"
                  data-spotlight
                  data-reveal="fade"
                  style={reveal(index)}
                >
                  <div className="pd-mission__cell-head">
                    <span className="pd-mission__icon">{principleIcons[principle.key]}</span>
                    <h3 className="pd-mission__cell-title">{principle.title}</h3>
                  </div>
                  <p className="pd-mission__cell-text">{principle.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </SpotlightArea>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ButtonIcon } from "../ButtonIcon";
import { HeroStage, SpeedCard } from "./HeroInteractive";

// Intro timeline (seconds). Everything after the copy hangs off these.
const T = {
  copy: 0.25,
  subtitle: 0.95,
  buttons: 1.15,
  lines: 1.3,
  platforms: 1.5,
  integrations: 2.0,
  wires: 2.15,
  hub: 2.45,
  flow: 2.85,
  results: 2.9,
  floats: 3.4,
};

const delay = (seconds: number, extra: Record<string, string | number> = {}) =>
  ({ "--d": `${seconds.toFixed(2)}s`, ...extra }) as CSSProperties;

const icon = (slug: string) => `/assets/menu/icons/${slug}.webp`;
const tech = (file: string) => `/assets/home/${file}`;

const titleLines: { text: string; accent?: boolean }[][] = [
  [{ text: "Build" }, { text: "the" }, { text: "Future", accent: true }],
  [{ text: "of" }, { text: "Your" }, { text: "Business." }],
];

// 3 x 3 grid of the platforms and backends I build on. `size` (px) evens
// out logos whose image has more empty space around them (default 40).
const platforms: { label: string; src: string; size?: number }[] = [
  { label: "Node.js", src: tech("icons8-node-js-96-c6247267.webp"), size: 44 },
  { label: "WordPress", src: icon("wordpress-website-development"), size: 38 },
  { label: "Wix", src: icon("wix-website-development"), size: 46 },
  { label: "Shopify", src: icon("shopify-website-development"), size: 44 },
  { label: "Laravel", src: tech("icons8-laravel-96-8be299fd.webp") },
  { label: "Webflow", src: icon("webflow-website-development"), size: 38 },
  { label: "Squarespace", src: icon("squarespace-website-development"), size: 38 },
  { label: "Next.js", src: icon("full-stack-web-application-development-next-js") },
  { label: "Firebase", src: tech("icons8-firebase-96-58aa4a83.webp"), size: 44 },
];

const integrations = [
  { label: "HubSpot CRM", src: icon("hubspot-crm-integration") },
  { label: "AI Automation", src: icon("ai-integration-workflow-automation") },
  { label: "Zoho CRM", src: icon("zoho-crm-integration") },
];

// Wire paths in the 1000 x 340 diagram canvas.
const wires = {
  platform: "M262 175 H316",
  top: "M402 100 C 432 100, 424 175, 446 175",
  middle: "M366 175 H446",
  bottom: "M402 250 C 432 250, 424 175, 446 175",
  output: "M598 175 H718",
};

const resultIcons: Record<string, ReactNode> = {
  design: (
    <>
      <path d="m12 19 7-7 3 3-7 7-3-3z" />
      <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="m2 2 7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </>
  ),
  speed: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  seo: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  security: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  support: (
    <>
      <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
    </>
  ),
};

const results = [
  { key: "design", label: "Design", pos: "tl" },
  { key: "speed", label: "Speed", pos: "tr" },
  { key: "seo", label: "SEO", pos: "ml" },
  { key: "security", label: "Security", pos: "mr" },
  { key: "support", label: "Support", pos: "b" },
];

function Glyph({ children, size = 18 }: { children: ReactNode; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function Hero() {
  let wordIndex = 0;

  return (
    <section className="hero-bg pd-hero">
      <HeroStage className="pd-hero__stage">
        {/* Thin guide lines behind everything, drawn in on load. */}
        <svg
          className="pd-hero__lines"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          style={delay(T.lines)}
        >
          <path d="M300 0 V500 Q300 540 260 540" pathLength={1} />
          <path className="is-dashed" d="M260 540 H0" />
          <path className="is-dashed" d="M0 600 H372 Q412 600 412 640 V900" />
          <path d="M1140 0 V500 Q1140 540 1180 540" pathLength={1} />
          <path className="is-dashed" d="M1180 540 H1440" />
          <path className="is-dashed" d="M1440 600 H1068 Q1028 600 1028 640 V900" />
        </svg>

        <div className="pd-hero__inner pd-heading--dark">
          <SpeedCard style={delay(T.floats)} />

          <div
            className="pd-float pd-float--secure pd-anim pd-anim--rise"
            style={delay(T.floats + 0.12)}
            aria-hidden="true"
          >
            <p className="pd-float__title">
              <Glyph size={13}>{resultIcons.security}</Glyph>
              Secure &amp; protected
            </p>
            <span className="pd-float__shield">
              <span className="pd-float__ring" />
              <span className="pd-float__ring" />
              <Glyph size={20}>{resultIcons.security}</Glyph>
            </span>
          </div>

          <h1 className="pd-hero__title">
            {titleLines.map((line, lineIndex) => (
              <span key={lineIndex} className="pd-hero__line">
                {line.map((word) => {
                  const index = wordIndex++;
                  return (
                    <span key={word.text}>
                      <span
                        className={`pd-hero__word ${word.accent ? "pd-accent" : ""}`}
                        style={delay(T.copy + index * 0.09)}
                      >
                        {word.text}
                      </span>{" "}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>

          <p className="pd-hero__subtitle pd-anim pd-anim--rise" style={delay(T.subtitle)}>
            I am <strong>Nizam Uddin</strong>, your partner in building
            high-performance, scalable web solutions that turn complex ideas into
            seamless digital experiences.
          </p>

          <div className="pd-hero__actions">
            <Link
              href="/work/"
              className="pd-btn pd-hero__primary pd-anim pd-anim--rise"
              style={delay(T.buttons)}
            >
              <span>View My Work</span>
              <ButtonIcon />
            </Link>
            <Link
              href="/client-feedback/"
              className="pd-btn pd-btn--light pd-anim pd-anim--rise"
              style={delay(T.buttons + 0.1)}
            >
              <span>Client Feedback</span>
              <ButtonIcon />
            </Link>
          </div>

          <div
            className="pd-flow"
            role="img"
            aria-label="Your platform and tools connect through ProDeveloper to a fast, secure, launch-ready website."
          >
            <span className="pd-flow__field pd-anim pd-anim--fade" style={delay(T.lines + 0.2)} />
            <span className="pd-flow__glow pd-anim pd-anim--fade" style={delay(T.hub)} />

            <svg className="pd-flow__wires" viewBox="0 0 1000 340" aria-hidden="true">
              {[wires.platform, wires.top, wires.middle, wires.bottom].map((d, index) => (
                <path
                  key={d}
                  className="pd-wire"
                  d={d}
                  pathLength={1}
                  style={delay(T.wires + index * 0.08)}
                />
              ))}
              <path
                className="pd-wire-dash pd-anim pd-anim--fade"
                d={wires.output}
                style={delay(T.hub + 0.2)}
              />
            </svg>

            {/* The travelling dots get their own small layer, and a halo
                circle instead of a drop-shadow filter: a filtered dot made the
                whole diagram repaint every frame, which stuttered the scroll. */}
            <svg
              className="pd-flow__wires pd-flow__pulses pd-anim pd-anim--fade"
              viewBox="0 0 1000 340"
              aria-hidden="true"
              style={delay(T.flow)}
            >
              {[wires.top, wires.middle, wires.bottom].map((d, index) => (
                <g key={d}>
                  <circle r="7" className="pd-flow__halo" />
                  <circle r="3" />
                  <animateMotion dur="2.4s" begin={`${index * 0.5}s`} repeatCount="indefinite" path={d} />
                </g>
              ))}
              <g className="is-output">
                <circle r="7.5" className="pd-flow__halo" />
                <circle r="3.5" />
                <animateMotion dur="1.8s" repeatCount="indefinite" path={wires.output} />
              </g>
            </svg>

            <div className="pd-flow__card pd-flow__platforms pd-anim pd-anim--rise" style={delay(T.platforms)}>
              <p className="pd-flow__card-title">Your Platform</p>
              <div className="pd-flow__grid">
                {platforms.map((platform, index) => (
                  <span
                    key={platform.label}
                    className="pd-flow__tile pd-anim pd-anim--pop"
                    data-label={platform.label}
                    style={delay(T.platforms + 0.15 + index * 0.06, { "--i": index, "--logo": `${platform.size ?? 40}px` })}
                  >
                    <Image src={platform.src} alt="" width={platform.size ?? 40} height={platform.size ?? 40} sizes={`${platform.size ?? 40}px`} />
                  </span>
                ))}
              </div>
            </div>

            <div className="pd-flow__nodes">
              {integrations.map((item, index) => (
                <span
                  key={item.label}
                  className={`pd-flow__node pd-flow__node--${index} pd-anim pd-anim--pop`}
                  data-label={item.label}
                  style={delay(T.integrations + index * 0.1)}
                >
                  <Image src={item.src} alt="" width={26} height={26} sizes="26px" />
                </span>
              ))}
            </div>

            <span className="pd-flow__hub pd-anim pd-anim--pop" style={delay(T.hub)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2 3 7v10l9 5 9-5V7z" />
                <path d="m9 10-2 2 2 2M15 10l2 2-2 2" />
              </svg>
              ProDeveloper
            </span>

            <span className="pd-flow__step pd-flow__step--0 pd-anim pd-anim--pop" style={delay(T.hub + 0.3)}>
              <Glyph size={11}>{resultIcons.speed}</Glyph>
            </span>
            <span className="pd-flow__step pd-flow__step--1 pd-anim pd-anim--pop" style={delay(T.hub + 0.4)}>
              <Glyph size={11}>
                <path d="M20 6 9 17l-5-5" />
              </Glyph>
            </span>

            <span className="pd-flow__label pd-anim pd-anim--rise" style={delay(T.results)}>
              <Glyph size={15}>
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
              </Glyph>
              Launch-Ready Website
            </span>

            <div className="pd-flow__card pd-flow__results pd-anim pd-anim--rise" style={delay(T.results + 0.1)}>
              <svg className="pd-flow__spokes" viewBox="0 0 280 280" aria-hidden="true">
                <path d="M140 132 L62 70 M140 132 L218 70 M140 132 L52 158 M140 132 L228 158 M140 132 L140 206" />
              </svg>
              <span className="pd-flow__core pd-anim pd-anim--pop" style={delay(T.results + 0.25)}>
                <Glyph size={24}>
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                  <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                </Glyph>
              </span>
              {results.map((result, index) => (
                <span
                  key={result.key}
                  className={`pd-flow__result pd-flow__result--${result.pos} pd-anim pd-anim--pop`}
                  style={delay(T.results + 0.35 + index * 0.08)}
                >
                  <span className="pd-flow__result-icon">
                    <Glyph size={17}>{resultIcons[result.key]}</Glyph>
                  </span>
                  {result.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </HeroStage>
    </section>
  );
}

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import InViewFlag from "@/components/InViewFlag";
import { SectionHeading } from "@/components/SectionHeading";
import { RatingScore, RatingStars } from "@/components/reviews/LiveRating";
import branding from "@/data/branding.json";
import { plus, siteStats } from "@/data/site-stats";
import { StatsCountUp } from "./about/StatsCountUp";

// About me + stats: portrait in a glowing frame, a short first-person intro,
// strengths, CTAs, and four stat cards that count up once on scroll.
// Styles: src/styles/sections/about.css

const reveal = (index: number) => ({ "--reveal-i": index }) as CSSProperties;

function Icon({ children }: { children: ReactNode }) {
  return (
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
      {children}
    </svg>
  );
}

const strengths = [
  "Pixel-perfect Figma to code",
  "Speed & Core Web Vitals tuning",
  "SEO-safe platform migrations",
  "Maintenance & 24/7 support",
];

type Stat = {
  value: number;
  suffix: string;
  label: string;
  icon: ReactNode;
  /** Draw a progress ring for this share (0-1) around the icon. */
  ring?: number;
};

const stats: Stat[] = [
  {
    value: siteStats.years,
    suffix: "+",
    label: "Years experience",
    icon: (
      <>
        <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
        <circle cx="12" cy="8" r="6" />
      </>
    ),
  },
  {
    value: siteStats.projects,
    suffix: "+",
    label: "Projects delivered",
    icon: (
      <>
        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
        <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
        <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
      </>
    ),
  },
  {
    value: siteStats.clients,
    suffix: "+",
    label: "Happy clients",
    icon: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    value: 99,
    suffix: "%",
    label: "Client satisfaction",
    ring: 0.99,
    icon: (
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    ),
  },
];

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const { value, suffix, label, icon, ring } = stat;
  return (
    <li className="pd-about__stat" data-spotlight data-reveal style={reveal(index)}>
      <span
        className={`pd-about__stat-icon${ring ? " pd-about__stat-icon--ring" : ""}`}
        aria-hidden="true"
      >
        {ring && (
          <svg className="pd-about__ring" viewBox="0 0 48 48" focusable="false">
            <circle className="pd-about__ring-track" cx="24" cy="24" r="21.5" />
            <circle
              className="pd-about__ring-arc"
              cx="24"
              cy="24"
              r="21.5"
              pathLength={1}
              data-count-ring={ring}
              style={{ strokeDashoffset: 1 - ring }}
            />
          </svg>
        )}
        <Icon>{icon}</Icon>
      </span>
      <p className="pd-about__stat-value">
        <span className="sr-only">{`${value}${suffix}`}</span>
        {/* The hidden sizer keeps the final width while the live number counts. */}
        <span className="pd-about__figure" aria-hidden="true">
          <span className="pd-about__num">
            <span className="pd-about__num-sizer">{value}</span>
            <span className="pd-about__num-live" data-count-to={value}>
              {value}
            </span>
          </span>
          <span className="pd-about__suffix">{suffix}</span>
        </span>
      </p>
      <p className="pd-about__stat-label">{label}</p>
    </li>
  );
}

function Portrait() {
  return (
    <div className="pd-about__portrait" data-reveal="scale">
      <div className="pd-about__aura" aria-hidden="true">
        <span className="pd-about__glow" />
        <svg className="pd-about__orbits" viewBox="0 0 900 900" focusable="false">
          <circle cx="450" cy="450" r="300" />
          <circle className="is-dashed" cx="450" cy="450" r="370" />
          <circle cx="450" cy="450" r="440" />
          <circle className="is-planet" cx="188" cy="188" r="4" />
          <circle className="is-planet" cx="757" cy="653" r="3" />
        </svg>
        <span className="pd-about__dots" />
      </div>

      <div className="pd-about__frame">
        <div className="pd-about__photo">
          <Image
            src={branding.portrait}
            alt="Portrait of Nizam Uddin, the web developer behind ProDeveloper"
            fill
            sizes="(min-width: 1024px) 530px, (min-width: 640px) 420px, calc(100vw - 68px)"
          />
        </div>
      </div>

      <div className="pd-about__badge pd-about__badge--rating">
        <span className="pd-about__score" aria-hidden="true">
          <RatingScore />
        </span>
        <span className="pd-about__badge-text">
          <RatingStars />
          <span className="pd-about__badge-label">Average client rating</span>
        </span>
      </div>

      <p className="pd-about__badge pd-about__badge--status">
        <span className="pd-about__status-dot" aria-hidden="true" />
        Open for new projects
      </p>
    </div>
  );
}

/**
 * home: the home page block, linking on to /about-us/.
 * page: the same block on the About page itself, linking to my work instead.
 */
export default function AboutSection({ variant = "home" }: { variant?: "home" | "page" }) {
  return (
    <section
      id="about"
      className="pd-surface pd-surface--soft pd-about px-6 py-20 md:py-28 lg:py-32"
    >
      <InViewFlag />
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-about__layout">
          <div className="pd-about__heading" data-reveal>
            <SectionHeading
              align="left"
              tone="light"
              eyebrow="About Me"
              title="Meet"
              accent="Nizam Uddin"
            />
          </div>

          <Portrait />

          <div className="pd-about__body">
            <div className="pd-about__copy" data-reveal>
              <p className="pd-about__lead">
                I&apos;m the developer behind <strong>ProDeveloper</strong>. For{" "}
                {plus(siteStats.years)} years I&apos;ve designed and built websites
                and web apps for businesses around the world:{" "}
                {plus(siteStats.projects)} projects for {plus(siteStats.clients)}{" "}
                clients on WordPress, Shopify, Webflow, Wix and custom Next.js.
              </p>
              <p>
                Beyond the build, I connect your site to the CRM and automations
                your team relies on, and tune every page for speed, SEO and
                security.
              </p>
            </div>

            <p className="pd-about__motto" data-reveal style={reveal(1)}>
              <span>
                <span className="pd-about__motto-part">
                  Driven by <em>Logic</em>,
                </span>{" "}
                <span className="pd-about__motto-part">
                  Defined by <em>Performance</em>.
                </span>
              </span>
            </p>

            <ul className="pd-about__points" data-reveal style={reveal(1)}>
              {strengths.map((strength) => (
                <li key={strength} className="pd-about__point">
                  <span className="pd-about__check" aria-hidden="true">
                    <Icon>
                      <path d="M20 6 9 17l-5-5" />
                    </Icon>
                  </span>
                  {strength}
                </li>
              ))}
            </ul>

            <div className="pd-about__actions" data-reveal style={reveal(2)}>
              <Link href="/#contact" className="pd-btn">
                <span>Let&apos;s work together</span>
                <ButtonIcon direction="down" />
              </Link>
              {variant === "page" ? (
                <Link href="/work/" className="pd-btn pd-btn--dark">
                  <span>See my work</span>
                  <ButtonIcon />
                </Link>
              ) : (
                <Link href="/about-us/" className="pd-btn pd-btn--dark">
                  <span>More about me</span>
                  <ButtonIcon />
                </Link>
              )}
            </div>
          </div>
        </div>

        <StatsCountUp className="pd-about__stats">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </StatsCountUp>
      </div>
    </section>
  );
}

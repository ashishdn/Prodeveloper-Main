import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import { plus, siteStats } from "@/data/site-stats";

// About page "Why partners trust me" (dark surface): a statement card with
// two numbers, four reasons and a trust band. Same glass cards and cursor
// spotlight as the rest of the site; hover only changes colours.
// Styles: src/styles/sections/about-page.css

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

const reasons: { title: string; text: string; icon: ReactNode }[] = [
  {
    title: "Deep Industry Expertise",
    text: `${plus(siteStats.years)} years of engineering knowledge applied to every project.`,
    icon: (
      <>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "High Performance",
    text: "Page speed and security optimized for maximum conversions.",
    icon: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
  },
  {
    title: "On-Time Delivery",
    text: "Strict adherence to deadlines with zero compromise on quality.",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </>
    ),
  },
  {
    title: "Future-Proof Tech",
    text: "Scaling your business with the latest, most secure technology stacks.",
    icon: (
      <>
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
      </>
    ),
  },
];

const faces = [
  "/assets/about/client_2_yxasft-665a43d7.png",
  "/assets/about/client_1_uosiht-40d6d777.webp",
  "/assets/about/WhatsApp_Image_2026-03-31_at_11-38-22_AM_ukxpfv-21f64a11.jpg",
];

/** The faint "engine" drawing behind the statement (SVG animations, no JS). */
function EngineArt() {
  const green = "rgb(var(--rgb-brand-light))";
  return (
    <svg className="pd-why__art" viewBox="0 0 400 400" fill="none" aria-hidden="true" focusable="false">
      <path d="M120 120 L280 280 M280 120 L120 280" stroke={green} strokeWidth="0.6" opacity="0.4" strokeDasharray="4 4" />
      <circle cx="200" cy="200" r="140" stroke={green} strokeWidth="0.6" strokeDasharray="15 15" opacity="0.35">
        <animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="40s" repeatCount="indefinite" />
      </circle>
      <circle cx="200" cy="200" r="96" stroke={green} strokeWidth="0.5" opacity="0.25" />
      <path d="M200 150 L243.3 175 V225 L200 250 L156.7 225 V175 Z" stroke={green} strokeWidth="2">
        <animate attributeName="opacity" values="0.35;1;0.35" dur="3s" repeatCount="indefinite" />
      </path>
      <circle cx="200" cy="200" r="15" fill={green} opacity="0.8">
        <animate attributeName="r" values="15;18;15" dur="2s" repeatCount="indefinite" />
      </circle>
      {[
        [120, 120],
        [280, 120],
        [120, 280],
        [280, 280],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" fill={green} />
      ))}
      <circle cx="120" cy="120" r="5" stroke={green}>
        <animate attributeName="r" values="5;15" dur="1.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0" dur="1.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="280" cy="280" r="5" stroke={green}>
        <animate attributeName="r" values="5;15" dur="1.5s" begin="0.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0" dur="1.5s" begin="0.5s" repeatCount="indefinite" />
      </circle>
      <circle r="3" fill="rgb(var(--rgb-white))">
        <animateMotion path="M120 120 L280 280" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle r="3" fill="rgb(var(--rgb-white))">
        <animateMotion path="M280 120 L120 280" dur="4s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export default function WhyChooseUs() {
  return (
    <section id="why-me" className="pd-surface pd-surface--dark pd-sp-section pd-why">
      <div className="pd-sp-wrap relative">
        <div className="pd-why__head" data-reveal>
          <SectionHeading
            align="left"
            tone="dark"
            eyebrow="Strategic Partnership"
            title="Why Partners Trust Me"
            accent="With Their Vision"
          />
        </div>

        <SpotlightArea className="pd-why__grid">
          <article className="pd-why__lead" data-spotlight data-reveal>
            <EngineArt />
            <div className="pd-why__lead-copy">
              <p className="pd-why__kicker">My approach</p>
              <h3 className="pd-why__lead-title">
                Driving Success <br />
                Through <em>Innovation.</em>
              </h3>
              <p className="pd-why__quote">
                &ldquo;I don&apos;t just build websites; I build the digital engine that scales
                your business vision.&rdquo;
              </p>
            </div>
            <ul className="pd-why__stats">
              <li className="pd-why__stat pd-why__stat--solid">
                <span className="pd-why__stat-value">{plus(siteStats.years)}</span>
                <span className="pd-why__stat-label">Years Exp</span>
              </li>
              <li className="pd-why__stat">
                <span className="pd-why__stat-value">{plus(siteStats.clients)}</span>
                <span className="pd-why__stat-label">Global Trust</span>
              </li>
            </ul>
          </article>

          {reasons.map((reason, index) => (
            <article
              key={reason.title}
              className="pd-why__card"
              data-spotlight
              data-reveal
              style={reveal(index % 2)}
            >
              <div className="pd-why__card-top">
                <span className="pd-why__icon">
                  <Icon>{reason.icon}</Icon>
                </span>
                <span className="pd-why__num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="pd-why__title">{reason.title}</h3>
              <p className="pd-why__text">{reason.text}</p>
            </article>
          ))}
        </SpotlightArea>

        <div className="pd-why__band" data-reveal>
          <div className="pd-why__band-copy">
            <ul className="pd-why__faces" aria-hidden="true">
              {faces.map((src) => (
                <li key={src}>
                  <Image src={src} alt="" width={46} height={46} sizes="46px" loading="lazy" />
                </li>
              ))}
              <li className="pd-why__faces-more">{plus(siteStats.clients)}</li>
            </ul>
            <p className="pd-why__band-text">
              <strong>Trusted by {plus(siteStats.clients)} clients</strong>
              Exceptional quality that exceeds industry standards.
            </p>
          </div>
          <Link href="/services/" className="pd-btn">
            <span>Build Your Vision</span>
            <ButtonIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

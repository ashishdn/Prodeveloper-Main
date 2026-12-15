import { Suspense } from "react";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import InViewFlag from "@/components/InViewFlag";
import Skeleton from "@/components/Skeleton";
import { findCaseStudyCardsDetailed } from "@/lib/exprovia-api";

const STEPS = [
  {
    title: "Challenge",
    text: "The business problem and why it mattered",
    icon: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8",
  },
  {
    title: "Approach",
    text: "The decisions, trade-offs and plan",
    icon: "M9 4 3 7v13l6-3 6 3 6-3V4l-6 3zM9 4v13M15 7v13",
  },
  { title: "Build", text: "Architecture, stack and delivery", icon: "m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" },
  { title: "Results", text: "Outcomes against the starting point", icon: "M3 17l6-6 4 4 8-8M15 7h6v6" },
];

/** Numbers that come from the published case studies themselves. */
async function HeroStats() {
  const studies = (await findCaseStudyCardsDetailed()) ?? [];
  if (!studies.length) return null;
  const results = studies.reduce((sum, study) => sum + study.metrics.length, 0);
  const industries = new Set(studies.map((study) => study.industry).filter(Boolean)).size;
  const stats = [
    { value: studies.length, label: "published case studies" },
    { value: results, label: "results tracked" },
    ...(industries ? [{ value: industries, label: industries === 1 ? "industry" : "industries" }] : []),
  ];
  return (
    <dl className="pd-cs2-stats">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt>{stat.label}</dt>
          <dd>{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function StatsFallback() {
  return (
    <div className="pd-cs2-stats" aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <div key={index}>
          <Skeleton tone="dark" className="h-7 w-10" />
          <Skeleton tone="dark" className="h-3 w-24" />
        </div>
      ))}
    </div>
  );
}

/**
 * The case studies hero (dark): the promise and live counts on the left, and
 * on the right what every story contains, from problem to results.
 */
export default function CaseStudiesHero() {
  return (
    <section className="hero-bg pd-svd-hero pd-cs2-hero">
      <InViewFlag />
      <div className="pd-svd-hero__glow" aria-hidden="true" />
      <div className="pd-svd-hero__inner">
        <div className="pd-svd-hero__copy">
          <nav aria-label="Breadcrumb" className="pd-svd-crumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li aria-current="page">Case Studies</li>
            </ol>
          </nav>
          <span className="pd-eyebrow pd-svd-hero__eyebrow">
            <span className="pd-eyebrow__dot" aria-hidden="true" />
            Case studies · projects in practice
          </span>
          <h1 className="pd-svd-hero__title pd-sp-hero__title">
            Real challenges. <span className="pd-svd-hero__accent">Thoughtful solutions.</span>
          </h1>
          <p className="pd-svd-hero__intro">
            Go behind the build. Each story follows a project from the first problem statement to architecture, delivery
            and the results at the end.
          </p>
          <Suspense fallback={<StatsFallback />}>
            <HeroStats />
          </Suspense>
          <div className="pd-svd-hero__actions">
            <a href="#browse" className="pd-btn">
              <span>Browse case studies</span>
              <ButtonIcon direction="down" />
            </a>
            <Link href="/#contact" className="pd-btn pd-svd-ghost">
              <span>Start a project</span>
              <ButtonIcon />
            </Link>
          </div>
        </div>

        <aside className="pd-svd-panel pd-cs2-anatomy" aria-label="What every case study covers">
          <p className="pd-cs2-anatomy__kicker">Inside every story</p>
          <p className="pd-cs2-anatomy__title">From problem to proof.</p>
          <ol className="pd-cs2-anatomy__steps">
            {STEPS.map((step, index) => (
              <li key={step.title} data-last={index === STEPS.length - 1 || undefined}>
                <span className="pd-cs2-anatomy__icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={step.icon} />
                  </svg>
                </span>
                <span className="min-w-0">
                  <strong>{step.title}</strong>
                  <small>{step.text}</small>
                </span>
                <span className="pd-cs2-anatomy__n" aria-hidden="true">
                  0{index + 1}
                </span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}

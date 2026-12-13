import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import InViewFlag from "@/components/InViewFlag";
import { ApiIcon } from "@/components/services/page/ApiIcon";
import { CheckIcon, splitAccent } from "@/components/services/page/parts";
import type { JumpLink } from "@/components/services/page/SpHero";
import type { SolutionPage } from "@/lib/exprovia-content";

/**
 * Solution hero (dark), in the same layout as the API service hero: copy and
 * calls to action on the left, the "at a glance" panel (stats and
 * highlights) on the right, the in-page links underneath.
 * Styles: .pd-svd-* in service-detail.css, .pd-sp-* in service-page.css.
 */
export default function SolutionHero({
  page,
  groupLabel,
  jump,
}: {
  page: SolutionPage;
  groupLabel?: string;
  jump: JumpLink[];
}) {
  const { hero, name, cta } = page;
  const { lead, accent } = splitAccent(hero.heading, 3);
  const primary = cta.primary ?? { label: "Book a free consultation", href: "/#contact" };

  return (
    <section className="hero-bg pd-svd-hero">
      <InViewFlag />
      <div className="pd-svd-hero__glow" aria-hidden="true" />
      <div className="pd-svd-hero__inner">
        <div className="pd-svd-hero__copy">
          <nav aria-label="Breadcrumb" className="pd-svd-crumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/solutions/">Solutions</Link>
              </li>
              <li aria-current="page">{name}</li>
            </ol>
          </nav>

          {hero.eyebrow && (
            <span className="pd-eyebrow pd-svd-hero__eyebrow">
              <span className="pd-eyebrow__dot" aria-hidden="true" />
              {hero.eyebrow}
            </span>
          )}

          <h1 className="pd-svd-hero__title pd-sp-hero__title">
            {lead && <>{lead} </>}
            <span className="pd-svd-hero__accent">{accent}</span>
          </h1>

          {hero.intro && <p className="pd-svd-hero__intro">{hero.intro}</p>}

          <div className="pd-svd-hero__actions">
            <Link href={primary.href} className="pd-btn">
              <span>{primary.label}</span>
              <ButtonIcon />
            </Link>
            {page.process.steps.length > 0 && (
              <Link href="#process" className="pd-btn pd-svd-ghost">
                <span>{page.process.eyebrow || "How we deliver"}</span>
                <ButtonIcon direction="down" />
              </Link>
            )}
          </div>
        </div>

        <aside className="pd-svd-panel" aria-label={`${name} at a glance`}>
          <div className="pd-svd-panel__top">
            <span className="pd-svd-panel__logo pd-sp-hero__mark">
              <span className="pd-svd-panel__orbit" aria-hidden="true" />
              <ApiIcon name={page.icon} className="size-7" />
            </span>
            <div className="min-w-0">
              <p className="pd-svd-panel__kicker">{groupLabel || "At a glance"}</p>
              <p className="pd-svd-panel__name">{name}</p>
            </div>
          </div>

          {hero.stats.length > 0 && (
            <dl className="pd-sp-facts">
              {hero.stats.map((stat) => (
                <div key={stat.label} className="pd-sp-facts__item">
                  <dt className="pd-sp-facts__label">{stat.label}</dt>
                  <dd className="pd-sp-facts__value">{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {hero.highlights.length > 0 && (
            <ul className="pd-sp-hero__highlights">
              {hero.highlights.map((item) => (
                <li key={item}>
                  <span className="pd-svd-panel__check" aria-hidden="true">
                    <CheckIcon className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </aside>
      </div>

      {jump.length > 0 && (
        <nav aria-label="On this page" className="pd-svd-jump">
          <ul>
            {jump.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </section>
  );
}

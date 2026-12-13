import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import InViewFlag from "@/components/InViewFlag";
import type { ServicePage } from "@/lib/service-page";
import { ApiIcon } from "./ApiIcon";
import { CheckIcon, splitAccent } from "./parts";

export type JumpLink = { href: string; label: string };

/**
 * Hero (dark). Large screens: breadcrumb, eyebrow, heading, intro and the two
 * calls to action on the left; the "at a glance" panel (facts and
 * highlights) on the right; the in-page links underneath.
 */
export default function SpHero({ page, jump }: { page: ServicePage; jump: JumpLink[] }) {
  const { hero, facts, name } = page;
  const { lead, accent } = splitAccent(hero.heading || page.title);
  const icon = page.useCases.items[0]?.icon ?? "LuSparkles";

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
                <Link href="/services/">Services</Link>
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

          {(hero.intro || page.description) && (
            <p className="pd-svd-hero__intro">{hero.intro || page.description}</p>
          )}

          <div className="pd-svd-hero__actions">
            <Link href={hero.primary?.href ?? "/#contact"} className="pd-btn">
              <span>{hero.primary?.label ?? "Book a free consultation"}</span>
              <ButtonIcon />
            </Link>
            {hero.secondary && (
              <Link href={hero.secondary.href} className="pd-btn pd-svd-ghost">
                <span>{hero.secondary.label}</span>
                <ButtonIcon direction="down" />
              </Link>
            )}
          </div>
        </div>

        <aside className="pd-svd-panel" aria-label={`${name} at a glance`}>
          <div className="pd-svd-panel__top">
            <span className="pd-svd-panel__logo pd-sp-hero__mark">
              <span className="pd-svd-panel__orbit" aria-hidden="true" />
              <ApiIcon name={icon} className="size-7" />
            </span>
            <div className="min-w-0">
              <p className="pd-svd-panel__kicker">At a glance</p>
              <p className="pd-svd-panel__name">{name}</p>
            </div>
          </div>

          {facts.length > 0 && (
            <dl className="pd-sp-facts">
              {facts.map((fact) => (
                <div key={fact.label || fact.value} className="pd-sp-facts__item">
                  <dt className="pd-sp-facts__label">{fact.label}</dt>
                  <dd className="pd-sp-facts__value">{fact.value}</dd>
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

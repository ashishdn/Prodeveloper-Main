import type { CSSProperties } from "react";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import type { ServicePage } from "@/lib/service-page";
import { CheckIcon, SpHeading } from "./parts";

const reveal = (index: number) => ({ "--reveal-i": index }) as CSSProperties;

/**
 * Ways to work together (dark): one card per plan. The featured plan is the
 * light card with its badge; the others are glass cards on the dark surface.
 */
export default function SpPlans({ engagements }: { engagements: ServicePage["engagements"] }) {
  const { plans } = engagements;
  if (!plans.length) return null;
  return (
    <section id="pricing" className="pd-surface pd-surface--dark pd-sp-section">
      <div className="pd-sp-wrap">
        <SpHeading head={engagements} tone="dark" className="pd-sp-head" />

        <div className="pd-sp-plans" style={{ "--plans": plans.length } as CSSProperties}>
          {plans.map((plan, index) => (
            <article
              key={plan.name}
              className="pd-sp-plan-card"
              data-featured={plan.featured || undefined}
              data-reveal
              style={reveal(index)}
            >
              <div className="pd-sp-plan-card__head">
                <h3 className="pd-sp-plan-card__name">{plan.name}</h3>
                {plan.badge && <span className="pd-sp-plan-card__badge">{plan.badge}</span>}
              </div>
              {plan.price && <p className="pd-sp-plan-card__price">{plan.price}</p>}
              {plan.timing && (
                <p className="pd-sp-plan-card__timing">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2" />
                  </svg>
                  {plan.timing}
                </p>
              )}
              {plan.description && <p className="pd-sp-plan-card__desc">{plan.description}</p>}
              {plan.includes.length > 0 && (
                <ul className="pd-sp-plan-card__list">
                  {plan.includes.map((item) => (
                    <li key={item}>
                      <span className="pd-sp-plan-card__check" aria-hidden="true">
                        <CheckIcon className="size-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              <Link
                href={plan.cta?.href ?? "/#contact"}
                className={`pd-btn pd-sp-plan-card__cta ${plan.featured ? "" : "pd-svd-ghost"}`}
              >
                <span>{plan.cta?.label ?? "Get in touch"}</span>
                <ButtonIcon />
              </Link>
            </article>
          ))}
        </div>

        {engagements.note && <p className="pd-sp-note pd-sp-note--dark pd-sp-note--center">{engagements.note}</p>}
      </div>
    </section>
  );
}

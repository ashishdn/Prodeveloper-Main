import { SpotlightArea } from "@/components/Spotlight";
import { ApiIcon } from "@/components/services/page/ApiIcon";
import { splitAccent } from "@/components/services/page/parts";
import { SectionHeading } from "@/components/SectionHeading";
import type { SolutionGroup } from "@/lib/exprovia-content";
import { SolutionLinkCard } from "./SolutionSections";

/**
 * The solutions listing below the page hero: a row of links to each group,
 * then one section per group (white and soft in turn) with its solutions as
 * cards. Styles: src/styles/sections/solutions.css.
 */
export default function SolutionsIndex({ groups }: { groups: SolutionGroup[] }) {
  if (!groups.length) {
    return (
      <section className="pd-surface pd-surface--white pd-sp-section">
        <div className="pd-sol-empty" data-reveal>
          <p className="pd-sol-empty__title">Solutions are on their way</p>
          <p className="pd-sol-empty__text">
            This list could not be loaded just now. Please try again in a moment, or tell us what you need below.
          </p>
        </div>
      </section>
    );
  }

  return (
    <>
      <nav aria-label="Solution groups" className="pd-surface pd-surface--white pd-sol-groupnav">
        <ul>
          {groups.map((group) => (
            <li key={group.id}>
              <a href={`#${group.anchor}`} className="pd-sol-groupnav__link">
                <span className="pd-sp-icon" aria-hidden="true">
                  <ApiIcon name={group.icon} className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="pd-sol-groupnav__label">{group.label || group.title}</span>
                  <span className="pd-sol-groupnav__count">
                    {group.solutions.length} {group.statLabel || "solutions"}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {groups.map((group, index) => {
        const { lead, accent } = splitAccent(group.title);
        return (
          <section
            key={group.id}
            id={group.anchor}
            className={`pd-surface ${index % 2 ? "pd-surface--soft" : "pd-surface--white"} pd-sp-section pd-sol-group`}
          >
            <div className="pd-sp-wrap">
              <div className="pd-sp-head" data-reveal>
                <SectionHeading
                  eyebrow={group.label || undefined}
                  title={lead}
                  accent={accent}
                  description={group.intro || undefined}
                />
              </div>
              <SpotlightArea className="pd-sol-grid">
                {group.solutions.map((solution, cardIndex) => (
                  <SolutionLinkCard key={solution.slug} solution={solution} badge={group.badge} index={cardIndex} />
                ))}
              </SpotlightArea>
            </div>
          </section>
        );
      })}
    </>
  );
}

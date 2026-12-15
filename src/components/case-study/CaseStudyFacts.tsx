import Image from "next/image";
import type { ReactNode } from "react";
import { CaseIcon, type CaseIconName } from "./icons";
import type { CaseStudyModel, FactItem } from "./model";

/*
 * The facts under the project hero, in two rows: who it is for, what it runs
 * on and how big it is; then what it is built with and what it does. Long
 * lists show the first few and link to the full list further down the page,
 * so the strip keeps its shape however much a project uses.
 */

const MAX_INDUSTRIES = 4;
const MAX_BUILT = 6;
const MAX_FEATURES = 6;
// WordPress size_list values, smallest to largest.
const SIZE_SCALE = ["One Page", "Small", "Medium", "Large", "Enterprise"];

const key = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

function Cell({
  icon,
  label,
  wide,
  children,
}: {
  icon: CaseIconName;
  label: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="pd-case-facts2__cell" data-wide={wide ? "" : undefined}>
      <dt>
        <span className="pd-case-facts2__icon" aria-hidden="true">
          <CaseIcon name={icon} />
        </span>
        {label}
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

function Mark({ item }: { item: FactItem }) {
  return (
    <span className="pd-case-facts2__mark" data-logo={item.logo ? "" : undefined} aria-hidden="true">
      {item.logo ? (
        <Image src={item.logo} alt="" width={18} height={18} sizes="18px" />
      ) : (
        <CaseIcon name={item.icon} />
      )}
    </span>
  );
}

/** "See all 14" (a link to the full list) after the first few items. */
function SeeAll({ total, href, label }: { total: number; href: string; label: string }) {
  return (
    <a href={href} className="pd-case-facts2__all">
      See all {total}
      <span className="sr-only"> {label}</span>
      <CaseIcon name="arrowRight" />
    </a>
  );
}

export default function CaseStudyFacts({ study }: { study: CaseStudyModel }) {
  const level = Math.max(-1, ...study.sizes.map((size) => SIZE_SCALE.findIndex((step) => key(step) === key(size))));
  const built = study.builtWith.slice(0, MAX_BUILT);
  const features = study.featureItems.slice(0, MAX_FEATURES);
  const platformSummary = study.platformItems.find((item) => item.summary)?.summary;

  return (
    <dl className="pd-case-facts2" aria-label="Project facts">
      {study.industries.length > 0 ? (
        <Cell icon="target" label={study.industries.length === 1 ? "Industry" : "Industries"}>
          <ul className="pd-case-facts2__tags">
            {study.industries.slice(0, MAX_INDUSTRIES).map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
            {study.industries.length > MAX_INDUSTRIES && (
              <li className="pd-case-facts2__tag-more" title={study.industries.slice(MAX_INDUSTRIES).join(", ")}>
                +{study.industries.length - MAX_INDUSTRIES} more
                <span className="sr-only">: {study.industries.slice(MAX_INDUSTRIES).join(", ")}</span>
              </li>
            )}
          </ul>
          {study.subtitle && (
            <p className="pd-case-facts2__note">
              Built for <strong>{study.subtitle}</strong>
            </p>
          )}
        </Cell>
      ) : (
        <Cell icon="user" label="Client">
          <p className="pd-case-facts2__value">{study.name}</p>
          {study.subtitle && <p className="pd-case-facts2__note">{study.subtitle}</p>}
        </Cell>
      )}

      {study.platformItems.length > 0 && (
        <Cell icon="globe" label={study.platformItems.length === 1 ? "Platform" : "Platforms"}>
          <ul className="pd-case-facts2__platforms">
            {study.platformItems.map((item) => (
              <li key={item.label}>
                <Mark item={item} />
                {item.label}
              </li>
            ))}
          </ul>
          {platformSummary && <p className="pd-case-facts2__note">{platformSummary}</p>}
          {study.themes.length > 0 && (
            <p className="pd-case-facts2__theme">
              <CaseIcon name="layout" />
              <span>
                Theme: <strong>{study.themes.join(", ")}</strong>
              </span>
            </p>
          )}
        </Cell>
      )}

      {study.sizes.length > 0 && (
        <Cell icon="gauge" label="Project size">
          <p className="pd-case-facts2__size">{study.sizes.join(" / ")}</p>
          {level >= 0 && (
            <>
              <span
                className="pd-case-facts2__meter"
                role="img"
                aria-label={`Size ${level + 1} of ${SIZE_SCALE.length}: ${SIZE_SCALE.join(", ")}`}
              >
                {SIZE_SCALE.map((step, index) => (
                  <i key={step} data-on={index <= level ? "" : undefined} title={step} />
                ))}
              </span>
              <span className="pd-case-facts2__scale" aria-hidden="true">
                <span>{SIZE_SCALE[0]}</span>
                <span>{SIZE_SCALE[SIZE_SCALE.length - 1]}</span>
              </span>
            </>
          )}
        </Cell>
      )}

      {built.length > 0 && (
        <Cell icon="code" label="Built with" wide>
          <ul className="pd-case-facts2__built">
            {built.map((item) => (
              <li key={item.label}>
                <Mark item={item} />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
          {study.builtWith.length > built.length && (
            <SeeAll
              total={study.builtWith.length}
              href={study.hasStack ? "#stack" : "#integrations"}
              label="technologies, plugins and integrations"
            />
          )}
        </Cell>
      )}

      {features.length > 0 && (
        <Cell icon="sparkles" label="Features" wide>
          <ul className="pd-case-facts2__features">
            {features.map((item) => (
              <li key={item.label}>
                <span className="pd-case-facts2__feature-icon" aria-hidden="true">
                  <CaseIcon name={item.icon} />
                </span>
                {item.label}
              </li>
            ))}
          </ul>
          {study.featureItems.length > features.length && (
            <SeeAll total={study.featureItems.length} href="#overview" label="features" />
          )}
        </Cell>
      )}
    </dl>
  );
}

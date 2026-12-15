import Image from "next/image";
import type { ReactNode } from "react";
import { getProjectTech, type ProjectTech } from "@/lib/project-card";
import { CaseIcon, type CaseIconName } from "./icons";
import type { CaseStudyModel } from "./model";

/*
 * The facts strip under the project hero. Each cell answers one question
 * (what sector, which platform, how big, what else it uses, where it lives)
 * and keeps one height however long a list grows: a few items, then
 * "+N more" linking to the full list further down the page.
 */

const MAX_TERMS = 2;
const MAX_CHIPS = 3;
// WordPress size_list values, smallest to largest.
const SIZE_SCALE = ["One Page", "Small", "Medium", "Large", "Enterprise"];

const key = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

/** A platform name with its logo when one is known ("Next JS" is looked up as "Next.JS"). */
function platformTech(name: string): ProjectTech {
  return getProjectTech(name) ?? getProjectTech(name.replace(/\s+js$/i, ".JS")) ?? { label: name };
}

function More({ hidden, href, label }: { hidden: string[]; href?: string; label: string }) {
  if (!hidden.length) return null;
  const text = `+${hidden.length} more`;
  return (
    <>
      <span className="sr-only">, {hidden.join(", ")}</span>
      {href ? (
        <a href={href} className="pd-case-facts2__more" title={hidden.join(", ")}>
          <span aria-hidden="true">{text}</span>
          <span className="sr-only">({label})</span>
        </a>
      ) : (
        <span className="pd-case-facts2__more" title={hidden.join(", ")} aria-hidden="true">
          {text}
        </span>
      )}
    </>
  );
}

function Chips({ items, href, label }: { items: ProjectTech[]; href?: string; label: string }) {
  const shown = items.slice(0, MAX_CHIPS);
  return (
    <ul className="pd-case-facts2__chips">
      {shown.map((item) => (
        <li key={item.label}>
          {item.logo && (
            <span className="pd-case-facts2__logo" aria-hidden="true">
              <Image src={item.logo} alt="" width={16} height={16} sizes="16px" />
            </span>
          )}
          {item.label}
        </li>
      ))}
      {items.length > shown.length && (
        <li className="pd-case-facts2__chip-more">
          <More hidden={items.slice(MAX_CHIPS).map((item) => item.label)} href={href} label={label} />
        </li>
      )}
    </ul>
  );
}

function Cell({ icon, label, children, note }: { icon: CaseIconName; label: string; children: ReactNode; note?: ReactNode }) {
  return (
    <div className="pd-case-facts2__cell">
      <dt>
        <span className="pd-case-facts2__icon" aria-hidden="true">
          <CaseIcon name={icon} />
        </span>
        {label}
      </dt>
      <dd>
        <div className="pd-case-facts2__value">{children}</div>
        {note && <p className="pd-case-facts2__note">{note}</p>}
      </dd>
    </div>
  );
}

export default function CaseStudyFacts({ study }: { study: CaseStudyModel }) {
  const stackHref = study.hasStack ? "#stack" : undefined;
  const platforms = study.platforms.map(platformTech);

  // Techs already named under Platform are not repeated, unless that empties the cell.
  const platformKeys = new Set(study.platforms.map(key));
  const ownTechs = study.techs.filter((tech) => !platformKeys.has(key(tech.label)));
  const techs = ownTechs.length ? ownTechs : platforms.length ? [] : study.techs;

  const level = Math.max(-1, ...study.sizes.map((size) => SIZE_SCALE.findIndex((step) => key(step) === key(size))));
  const toolsNote =
    study.tools.length > 0 ? (
      <a href="#integrations" className="pd-case-facts2__link">
        {study.tools.length} {study.tools.length === 1 ? "plugin or integration" : "plugins & integrations"}
        <CaseIcon name="arrowRight" />
      </a>
    ) : undefined;

  return (
    <dl className="pd-case-facts2" aria-label="Project facts">
      {study.industries.length > 0 ? (
        <Cell icon="target" label={study.industries.length === 1 ? "Industry" : "Industries"}>
          {study.industries.slice(0, MAX_TERMS).join(", ")}
          <More hidden={study.industries.slice(MAX_TERMS)} label="more industries" />
        </Cell>
      ) : (
        <Cell icon="user" label="Client">
          {study.name}
        </Cell>
      )}

      {platforms.length > 0 && (
        <Cell
          icon="layout"
          label="Platform"
          note={study.themes.length > 0 ? `Theme: ${study.themes.join(", ")}` : undefined}
        >
          <Chips items={platforms} href={stackHref} label="see the full tech stack" />
        </Cell>
      )}

      {study.sizes.length > 0 && (
        <Cell icon="gauge" label="Project size">
          <span className="pd-case-facts2__size">{study.sizes.join(" / ")}</span>
          {level >= 0 && (
            <span
              className="pd-case-facts2__meter"
              role="img"
              aria-label={`Size ${level + 1} of ${SIZE_SCALE.length}: ${SIZE_SCALE.join(", ")}`}
            >
              {SIZE_SCALE.map((step, index) => (
                <i key={step} data-on={index <= level ? "" : undefined} title={step} />
              ))}
            </span>
          )}
          {level >= 0 && (
            <span className="pd-case-facts2__scale" aria-hidden="true">
              <span>{SIZE_SCALE[0]}</span>
              <span>{SIZE_SCALE[SIZE_SCALE.length - 1]}</span>
            </span>
          )}
        </Cell>
      )}

      {(techs.length > 0 || toolsNote) && (
        <Cell icon="code" label={techs.length ? "Built with" : "Tools"} note={techs.length ? toolsNote : undefined}>
          {techs.length ? <Chips items={techs} href={stackHref} label="see the full tech stack" /> : toolsNote}
        </Cell>
      )}

      {study.liveUrl && study.domain ? (
        <Cell icon="globe" label="Live website">
          <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="pd-case-facts2__site">
            <span>{study.domain}</span>
            <CaseIcon name="external" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Cell>
      ) : (
        study.features.length > 0 && (
          <Cell icon="check" label="Scope">
            {study.features.length} key features
          </Cell>
        )
      )}
    </dl>
  );
}

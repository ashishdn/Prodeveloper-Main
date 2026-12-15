import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { CheckIcon } from "@/components/services/page/parts";
import type { CaseStudy, CaseStudyBlock, CaseStudyPhase } from "@/lib/exprovia-content";
import CaseStudyChatDemo from "./CaseStudyChatDemo";
import CaseStudyRoadmap from "./CaseStudyRoadmap";

type Metrics = CaseStudy["metrics"];
type Block<T extends CaseStudyBlock["type"]> = Extract<CaseStudyBlock, { type: T }>;

const pad = (n: number) => String(n).padStart(2, "0");
const LEVELS = ["low", "medium", "high", "critical"];
const level = (value: string) => LEVELS.indexOf(value.trim().toLowerCase());
const tone = (value: string) => {
  const text = value.toLowerCase();
  if (/^p0$|critical|high|active|approved|demonstrated/.test(text)) return "strong";
  if (/^p1$|medium|review|follow|proposed/.test(text)) return "mid";
  return "soft";
};

/** Risk levels read as warnings: high and critical red, medium amber. */
const riskTone = (value: string) => (level(value) >= 2 ? "alert" : level(value) === 1 ? "mid" : "soft");

function Pill({ children, value, risk }: { children: ReactNode; value: string; risk?: boolean }) {
  return (
    <span className="pd-cs-pill" data-tone={risk ? riskTone(value) : tone(value)}>
      {children}
    </span>
  );
}

export function MetricTiles({ metrics }: { metrics: Metrics }) {
  return (
    <ul className="pd-cs-metrics">
      {metrics.map((metric) => (
        <li key={metric.label} className="pd-cs-metric">
          <span className="pd-cs-metric__value">{metric.value}</span>
          <span className="pd-cs-metric__label">{metric.label}</span>
          {metric.detail && <span className="pd-cs-metric__detail">{metric.detail}</span>}
        </li>
      ))}
    </ul>
  );
}

function Facts({ block }: { block: Block<"facts"> }) {
  if (block.layout === "cards") {
    return (
      <ul className="pd-cs-cards">
        {block.items.map((item) => (
          <li key={item.label} className="pd-cs-card-box">
            <h4 className="pd-cs-h4">{item.label}</h4>
            <p>{item.detail}</p>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <dl className="pd-cs2-rows">
      {block.items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

function Comparison({ block }: { block: Block<"comparison"> }) {
  return (
    <div className="pd-cs-compare">
      {(["before", "after"] as const).map((side) => (
        <div key={side} className="pd-cs-compare__side" data-side={side}>
          <p className="pd-cs-label">{block[side].label || (side === "before" ? "Before" : "After")}</p>
          <ol>
            {block[side].steps.map((step, index) => (
              <li key={step}>
                <span aria-hidden="true">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

function Table({ block }: { block: Block<"table"> }) {
  return (
    <figure className="pd-cs-figure">
      <div className="pd-cs-table" role="region" aria-label={block.caption || "Table"} tabIndex={0}>
        <table>
          {block.caption && <caption>{block.caption}</caption>}
          <thead>
            <tr>
              {block.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row.join("|")}>
                {row.map((cell, index) =>
                  index === 0 ? (
                    <th key={index} scope="row">
                      {cell}
                    </th>
                  ) : (
                    <td key={index}>
                      {block.badges.includes(index) && cell ? <Pill value={cell}>{cell}</Pill> : cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function RiskMatrix({ block }: { block: Block<"riskMatrix"> }) {
  const numbered = block.risks.map((risk, index) => ({ ...risk, n: index + 1 }));
  const axis = (key: "likelihood" | "impact") =>
    [...new Set(numbered.map((risk) => risk[key]))].sort((a, b) => level(a) - level(b));
  const likelihoods = axis("likelihood").reverse();
  const impacts = axis("impact");
  const heat = (likelihood: string, impact: string) => {
    const score = level(likelihood) + level(impact);
    return score >= 4 ? "alert" : score >= 3 ? "mid" : "soft";
  };

  return (
    <div className="pd-cs-risk">
      <figure className="pd-cs-figure">
        <div
          className="pd-cs-matrix"
          role="img"
          aria-label={`${block.matrixCaption || "Risk matrix"}: ${numbered
            .map((risk) => `R${risk.n} ${risk.name}, ${risk.likelihood} likelihood, ${risk.impact} impact`)
            .join("; ")}`}
          style={{ "--cols": impacts.length } as CSSProperties}
        >
          <span className="pd-cs-matrix__corner" aria-hidden="true">
            Likelihood ↓ / Impact →
          </span>
          {impacts.map((impact) => (
            <span key={impact} className="pd-cs-matrix__head" aria-hidden="true">
              {impact}
            </span>
          ))}
          {likelihoods.map((likelihood) => (
            <div key={likelihood} className="contents" aria-hidden="true">
              <span className="pd-cs-matrix__head pd-cs-matrix__head--row">{likelihood}</span>
              {impacts.map((impact) => {
                const here = numbered.filter((risk) => risk.likelihood === likelihood && risk.impact === impact);
                return (
                  <span
                    key={impact}
                    className="pd-cs-matrix__cell"
                    data-heat={heat(likelihood, impact)}
                    data-empty={!here.length || undefined}
                  >
                    {here.map((risk) => (
                      <b key={risk.n}>R{risk.n}</b>
                    ))}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        {block.matrixCaption && <figcaption>{block.matrixCaption}</figcaption>}
      </figure>

      <div>
        {block.registerCaption && <p className="pd-cs-label">{block.registerCaption}</p>}
        <ol className="pd-cs-risks">
          {numbered.map((risk) => (
            <li key={risk.n} className="pd-cs-card-box">
              <div className="pd-cs-risks__head">
                <span className="pd-cs-risks__id">R{risk.n}</span>
                <h4 className="pd-cs-h4">{risk.name}</h4>
                {risk.severity && (
                  <Pill value={risk.severity} risk>
                    {risk.severity} severity
                  </Pill>
                )}
              </div>
              <p className="pd-cs-risks__meta">
                Likelihood: {risk.likelihood} · Impact: {risk.impact}
              </p>
              <dl className="pd-cs-dl">
                {risk.mitigation && (
                  <div>
                    <dt>Mitigation</dt>
                    <dd>{risk.mitigation}</dd>
                  </div>
                )}
                {risk.recovery && (
                  <div>
                    <dt>Recovery</dt>
                    <dd>{risk.recovery}</dd>
                  </div>
                )}
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const DECISION_FIELDS = [
  ["problem", "Problem"],
  ["options", "Options"],
  ["approach", "Approach"],
  ["rationale", "Why"],
  ["tradeoffs", "Trade-offs"],
] as const;

function Decisions({ block }: { block: Block<"decisions"> }) {
  return (
    <ol className="pd-cs-decisions">
      {block.items.map((item, index) => (
        <li key={item.title} className="pd-cs-card-box">
          <div className="pd-cs-decisions__head">
            <span className="pd-cs-num">{pad(index + 1)}</span>
            <h4 className="pd-cs-h4">{item.title}</h4>
          </div>
          <dl className="pd-cs-dl pd-cs-dl--grid">
            {DECISION_FIELDS.filter(([key]) => item[key]).map(([key, label]) => (
              <div key={key} data-key={key}>
                <dt>{label}</dt>
                <dd>{item[key]}</dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ol>
  );
}

function Architecture({ block }: { block: Block<"architecture"> }) {
  return (
    <figure className="pd-cs-figure">
      <ol className="pd-cs-arch">
        {block.flow.map((step, index) =>
          step.kind === "node" ? (
            <li key={index} className="pd-cs-arch__node">
              <h4 className="pd-cs-h4">{step.title}</h4>
              {step.detail && <p>{step.detail}</p>}
              {step.tags.length > 0 && (
                <ul className="pd-cs-tags" aria-label="Technologies">
                  {step.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}
            </li>
          ) : (
            <li key={index} className="pd-cs-arch__branches">
              <ul>
                {step.items.map((branch) => (
                  <li key={branch.title} className="pd-cs-arch__node pd-cs-arch__node--branch">
                    <h4 className="pd-cs-h4">{branch.title}</h4>
                    {branch.detail && <p>{branch.detail}</p>}
                    {branch.steps.length > 0 && (
                      <ol className="pd-cs-arch__steps">
                        {branch.steps.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ol>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ),
        )}
      </ol>
      {block.caption && <figcaption>{block.caption}</figcaption>}
    </figure>
  );
}

function Workflow({ block }: { block: Block<"workflow"> }) {
  return (
    <div className="pd-cs-flow">
      {block.label && <p className="pd-cs-label">{block.label}</p>}
      <ol>
        {block.steps.map((step, index) => (
          <li key={step}>
            <span aria-hidden="true">{pad(index + 1)}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

function ChatWireframe({ block }: { block: Block<"chatWireframe"> }) {
  return (
    <div className="pd-cs-wire">
      <figure className="pd-cs-figure">
        <div className="pd-cs-window" aria-hidden="true">
          <div className="pd-cs-window__head">
            <span className="pd-cs-window__avatar">{block.assistantName.charAt(0)}</span>
            <span className="min-w-0">
              <strong>{block.assistantName}</strong>
              {block.assistantStatus && <small>{block.assistantStatus}</small>}
            </span>
          </div>
          <div className="pd-cs-window__body">
            {block.greeting && <p className="pd-cs-chat__msg pd-cs-chat__msg--bot">{block.greeting}</p>}
            {block.shortcuts.length > 0 && (
              <div className="pd-cs-window__chips">
                {block.shortcuts.map((shortcut) => (
                  <span key={shortcut}>{shortcut}</span>
                ))}
              </div>
            )}
          </div>
          <div className="pd-cs-window__input">{block.placeholder}</div>
        </div>
        {block.caption && <figcaption>{block.caption}</figcaption>}
      </figure>
      {block.notes.length > 0 && (
        <ul className="pd-cs-list">
          {block.notes.map((note) => (
            <li key={note.title}>
              <span className="pd-cs-tick" aria-hidden="true">
                <CheckIcon className="size-3" />
              </span>
              <div className="min-w-0">
                <h4 className="pd-cs-h4">{note.title}</h4>
                {note.detail && <p>{note.detail}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Timeline({ block }: { block: Block<"timeline"> }) {
  return (
    <ol className="pd-cs-timeline">
      {block.items.map((item) => (
        <li key={item.title}>
          {item.when && <span className="pd-cs-pill">{item.when}</span>}
          <h4 className="pd-cs-h4">{item.title}</h4>
          {item.detail && <p>{item.detail}</p>}
        </li>
      ))}
    </ol>
  );
}

function AdminPreview({ block }: { block: Block<"adminPreview"> }) {
  return (
    <figure className="pd-cs-figure">
      <div className="pd-cs-admin">
        <div className="pd-cs-admin__chrome" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="pd-cs-admin__panels">
          {block.panels.map((panel) => (
            <section key={panel.title} className="pd-cs-admin__panel" aria-label={panel.title}>
              <h4 className="pd-cs-label">{panel.title}</h4>
              <ul>
                {panel.items.map((item) => (
                  <li key={item.label}>
                    <span>{item.label}</span>
                    {item.status && <Pill value={item.status}>{item.status}</Pill>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
      {block.caption && <figcaption>{block.caption}</figcaption>}
    </figure>
  );
}

const nf = new Intl.NumberFormat("en-US");

function Distribution({ block }: { block: Block<"distribution"> }) {
  const total = block.segments.reduce((sum, segment) => sum + segment.value, 0);
  const share = (value: number) => Math.round((value / total) * 1000) / 10;
  return (
    <figure className="pd-cs-figure pd-cs-dist">
      <div className="pd-cs-dist__bar" aria-hidden="true">
        {block.segments.map((segment, index) => (
          <span key={segment.label} data-i={index % 4} style={{ flexGrow: segment.value }} />
        ))}
      </div>
      <ul className="pd-cs-dist__legend">
        {block.segments.map((segment, index) => (
          <li key={segment.label}>
            <span className="pd-cs-dist__dot" data-i={index % 4} aria-hidden="true" />
            <strong>{share(segment.value)}%</strong>
            <span>
              {nf.format(segment.value)} {segment.label}
            </span>
          </li>
        ))}
      </ul>
      {block.caption && <figcaption>{block.caption}</figcaption>}
    </figure>
  );
}

function Cta({ title, text }: { title: string; text: string }) {
  return (
    <div className="pd-cs2-cta">
      <div className="pd-cs2-cta__glow" aria-hidden="true" />
      <p className="pd-cs2-cta__title">{title}</p>
      <p className="pd-cs2-cta__text">{text}</p>
      <div className="pd-cs2-cta__actions">
        <Link href="/#contact" className="pd-btn">
          <span>Discuss your project</span>
          <ButtonIcon />
        </Link>
        <Link href="/case-studies/" className="pd-btn pd-svd-ghost">
          <span>Explore more case studies</span>
          <ButtonIcon />
        </Link>
      </div>
    </div>
  );
}

const CTA_TEXT =
  "Tell me where your workflows break down, and I will come back with a clear plan and an honest estimate.";

function BlockView({ block, metrics }: { block: CaseStudyBlock; metrics: Metrics }) {
  switch (block.type) {
    case "paragraph":
      return <p className="pd-cs-p">{block.text}</p>;
    case "facts":
      return <Facts block={block} />;
    case "comparison":
      return <Comparison block={block} />;
    case "table":
      return <Table block={block} />;
    case "riskMatrix":
      return <RiskMatrix block={block} />;
    case "decisions":
      return <Decisions block={block} />;
    case "architecture":
      return <Architecture block={block} />;
    case "disclosure":
      return (
        <details className="pd-cs-disclosure">
          <summary>{block.summary}</summary>
          <p>{block.text}</p>
        </details>
      );
    case "workflow":
      return <Workflow block={block} />;
    case "chatWireframe":
      return <ChatWireframe block={block} />;
    case "timeline":
      return <Timeline block={block} />;
    case "chatDemo":
      return <CaseStudyChatDemo demo={block} />;
    case "adminPreview":
      return <AdminPreview block={block} />;
    case "metrics":
      return metrics.length ? <MetricTiles metrics={metrics} /> : null;
    case "distribution":
      return <Distribution block={block} />;
    case "cta":
      return <Cta title="Planning something similar?" text={CTA_TEXT} />;
  }
}

/**
 * The full case study, phase by phase (soft surface): the sticky roadmap
 * (large screens) beside the phases; each phase opens with a header card,
 * then its numbered chapters (1.1, 1.2 ...) and their blocks. A chapter that
 * is only a call to action becomes the closing CTA card.
 */
export default function CaseStudyStory({ phases, metrics }: { phases: CaseStudyPhase[]; metrics: Metrics }) {
  const ids = phases.map((_, index) => `phase-${pad(index + 1)}`);
  return (
    <section className="pd-surface pd-surface--soft pd-sp-section" aria-label="The full case study">
      <div className="pd-sp-wrap pd-cs2-doc">
        <CaseStudyRoadmap
          phases={phases.map((phase, index) => ({
            id: ids[index],
            title: phase.title,
            chapters: phase.chapters.map((chapter) => ({ id: chapter.id, navLabel: chapter.navLabel })),
          }))}
        />

        <div className="pd-cs2-phases-body">
          {phases.map((phase, index) => (
            <div key={phase.title} className="pd-cs2-phase">
              <header id={ids[index]} className="pd-cs2-phase__head" data-reveal>
                <span className="pd-cs2-phase__badge" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <div className="min-w-0">
                  <p className="pd-cs2-phase__meta">
                    Phase {pad(index + 1)} · {phase.chapters.length}{" "}
                    {phase.chapters.length === 1 ? "section" : "sections"}
                  </p>
                  <h2 className="pd-cs2-phase__title">{phase.title}</h2>
                  {phase.summary && <p className="pd-cs2-phase__summary">{phase.summary}</p>}
                </div>
              </header>

              {phase.chapters.map((chapter, chapterIndex) => {
                const onlyCta = chapter.blocks.length === 1 && chapter.blocks[0].type === "cta";
                if (onlyCta) {
                  return (
                    <section key={chapter.id} id={chapter.id} className="pd-cs-chapter" aria-label={chapter.title}>
                      <Cta title={chapter.title} text={chapter.intro || CTA_TEXT} />
                    </section>
                  );
                }
                return (
                  <section
                    key={chapter.id}
                    id={chapter.id}
                    className="pd-cs-chapter"
                    aria-labelledby={`${chapter.id}-title`}
                  >
                    <div>
                      <span className="pd-cs2-chapter__num">
                        {index + 1}.{chapterIndex + 1}
                      </span>
                      <h3 id={`${chapter.id}-title`} className="pd-cs-chapter__title">
                        {chapter.title}
                      </h3>
                    </div>
                    {chapter.intro && <p className="pd-cs-chapter__intro">{chapter.intro}</p>}
                    {chapter.blocks.map((block, blockIndex) => (
                      <div key={blockIndex} className="pd-cs-block">
                        <BlockView block={block} metrics={metrics} />
                      </div>
                    ))}
                  </section>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

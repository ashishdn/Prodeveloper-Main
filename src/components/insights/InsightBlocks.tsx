import type { ReactNode } from "react";
import type { InsightBlock } from "@/lib/exprovia-content";
import CopyCode from "./CopyCode";
import ResponsiveImage from "./ResponsiveImage";
import InsightText, { plainInsightText } from "./InsightText";

// An insight's body, block by block, as the Exprovia API sends it
// (paragraph, heading, list, table, image, code, callout).
// Styles: src/styles/sections/insights.css (.pd-ins-prose).

const CODE_NAMES: Record<string, string> = {
  bash: "Bash",
  html: "HTML",
  javascript: "JavaScript",
  js: "JavaScript",
  json: "JSON",
  python: "Python",
  sql: "SQL",
  ts: "TypeScript",
  typescript: "TypeScript",
};

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

function Block({ block }: { block: InsightBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p>
          <InsightText text={block.text} />
        </p>
      );
    case "heading": {
      const Tag = block.level === 3 ? "h3" : "h2";
      return (
        <Tag id={block.id}>
          <InsightText text={block.text} />
        </Tag>
      );
    }
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag className={block.ordered ? "pd-ins-list pd-ins-list--ordered" : "pd-ins-list"}>
          {block.items.map((item, index) => (
            <li key={index}>
              <InsightText text={item} />
            </li>
          ))}
        </Tag>
      );
    }
    case "table": {
      const hasHeader = block.header.some(Boolean);
      const label = hasHeader ? plainInsightText(block.header.filter(Boolean).join(", ")) : "Table";
      return (
        // Wide tables scroll sideways; the region can take focus for that.
        <div className="pd-ins-table" role="region" aria-label={label} tabIndex={0}>
          <table>
            {hasHeader && (
              <thead>
                <tr>
                  {block.header.map((cell, index) => (
                    <th key={index} scope="col">
                      <InsightText text={cell} />
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, index) => {
                    const Cell = index === 0 ? "th" : "td";
                    return (
                      <Cell key={index} {...(index === 0 ? { scope: "row" } : {})}>
                        <InsightText text={cell} />
                      </Cell>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "image":
      return (
        <figure className="pd-ins-figure">
          <ResponsiveImage src={block.src} alt={block.alt} sizes="(min-width: 1024px) 760px, 100vw" width={1152} height={864} />
          {block.caption && (
            <figcaption>
              <InsightText text={block.caption} />
            </figcaption>
          )}
        </figure>
      );
    case "code":
      return (
        <figure className="pd-ins-code">
          <figcaption className="pd-ins-code__bar">
            <span className="pd-ins-code__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="pd-ins-code__lang">{CODE_NAMES[block.language] ?? (block.language || "Code")}</span>
            <CopyCode code={block.code} />
          </figcaption>
          <pre tabIndex={0}>
            <code>{block.code}</code>
          </pre>
        </figure>
      );
    case "callout":
      return (
        <aside className="pd-ins-callout">
          <span className="pd-ins-callout__icon">
            <Icon>
              <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
              <path d="M9 18h6" />
              <path d="M10 22h4" />
            </Icon>
          </span>
          <div>
            {block.title && (
              <p className="pd-ins-callout__title">
                <InsightText text={block.title} />
              </p>
            )}
            <p className="pd-ins-callout__text">
              <InsightText text={block.text} />
            </p>
          </div>
        </aside>
      );
  }
}

export default function InsightBlocks({ blocks }: { blocks: InsightBlock[] }) {
  return (
    <div className="pd-ins-prose">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";

// Inline text of an insight from the Exprovia API. The API marks up text
// with **bold** and [label](url); nothing else (no HTML), so this is all
// that is parsed. Links:
// - "/..." and "#..." stay on this site;
// - http(s) links open in a new tab;
// - "#service-link" is a placeholder the CMS leaves for a link it has not
//   filled in yet, so its label is shown as plain text;
// - anything else (javascript:, data: ...) is dropped, keeping the label.

const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** An absolute http(s) link, or null. */
function webUrl(href: string) {
  try {
    const url = new URL(href);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith("#service")) return <>{children}</>;
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className="pd-ins-link">
        {children}
      </Link>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} className="pd-ins-link">
        {children}
      </a>
    );
  }
  const url = webUrl(href);
  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className="pd-ins-link pd-ins-link--out">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  // Not a link this page can follow: keep the label only.
  return <>{children}</>;
}

function parse(text: string, prefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let index = 0;
  for (const match of text.matchAll(TOKEN)) {
    const at = match.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const key = `${prefix}${index++}`;
    if (match[1] !== undefined) {
      out.push(<strong key={key}>{parse(match[1], `${key}.`)}</strong>);
    } else {
      out.push(
        <InlineLink key={key} href={match[3]}>
          {parse(match[2], `${key}.`)}
        </InlineLink>,
      );
    }
    last = at + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** One line of API text with its **bold** and [links](url). */
export default function InsightText({ text }: { text: string }) {
  return <>{parse(text, "t")}</>;
}

/** The same text without markup (for alt text, metadata, contents lists). */
export function plainInsightText(text: string) {
  let out = text;
  // Twice covers **bold** inside a link label and a link inside bold.
  for (let pass = 0; pass < 2; pass += 1) {
    out = out.replace(TOKEN, (_, bold: string | undefined, label: string | undefined) => bold ?? label ?? "");
  }
  return out;
}

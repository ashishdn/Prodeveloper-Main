import { createElement, type ReactNode } from "react";
import { parseDocument } from "htmlparser2";

type HtmlNode = ReturnType<typeof parseDocument>["children"][number];

// Same rules as the WordPress article renderer (blog/WordPressArticle.tsx):
// only semantic markup survives; scripts, event handlers, inline styles and
// unsafe URLs never reach the page.
const allowed = new Set([
  "div", "section", "p", "h2", "h3", "h4", "h5", "h6", "strong", "em", "b", "i", "u", "s", "a", "ul", "ol",
  "li", "blockquote", "pre", "code", "br", "hr", "figure", "figcaption", "table", "thead", "tbody", "tfoot",
  "tr", "th", "td", "span", "sup", "sub",
]);
const excluded = new Set(["script", "style", "link", "meta", "iframe", "object", "embed", "form", "input", "button", "svg", "math", "template"]);

function safeUrl(value: string, image = false) {
  try {
    const url = new URL(value, "https://example.invalid");
    const protocols = image ? ["https:"] : ["https:", "http:", "mailto:", "tel:"];
    if (!protocols.includes(url.protocol)) return undefined;
    // Relative links stay relative (to this site).
    return url.hostname === "example.invalid" ? `${url.pathname}${url.search}${url.hash}` : url.href;
  } catch {
    return undefined;
  }
}

function renderNode(node: HtmlNode, key: string): ReactNode {
  if (node.type === "text") return node.data;
  if (!("attribs" in node) || excluded.has(node.name)) return null;
  if (node.name === "img") {
    const src = safeUrl(node.attribs.src || "", true);
    if (!src) return null;
    return (
      // Images come from any host the API names, so next/image (which needs
      // every host listed in next.config) is not used here.
      // eslint-disable-next-line @next/next/no-img-element
      <img key={key} src={src} alt={node.attribs.alt || ""} loading="lazy" decoding="async" className="pd-insight__img" />
    );
  }
  const children = node.children.map((child, index) => renderNode(child, `${key}.${index}`));
  if (!allowed.has(node.name) && node.name !== "h1") return children;
  const props: Record<string, unknown> = { key };
  if (node.name === "a") {
    props.href = safeUrl(node.attribs.href || "");
    if (node.attribs.target === "_blank") {
      props.target = "_blank";
      props.rel = "noopener noreferrer";
    }
  }
  return createElement(node.name === "h1" ? "h2" : node.name, props, ...children);
}

/** An insight's body: HTML when the API sends markup, otherwise plain text
 *  with blank lines between paragraphs. */
export default function InsightBody({ body }: { body: string }) {
  const html = /<[a-z][\s\S]*>/i.test(body);
  return (
    <div className="cms-rich-text pd-insight__body">
      {html
        ? parseDocument(body).children.map((node, index) => renderNode(node, String(index)))
        : body
            .split(/\n\s*\n/)
            .map((paragraph) => paragraph.trim())
            .filter(Boolean)
            .map((paragraph, index) => <p key={index}>{paragraph}</p>)}
    </div>
  );
}

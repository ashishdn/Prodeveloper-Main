import type { CaseIconName } from "./icons";

/*
 * Sorts a project's plugin / integration names (WordPress plugin_list) into
 * groups by what the tool is for. The groups describe the tools themselves
 * (Yoast SEO is an SEO plugin), never what they achieved for the client.
 * A tool that matches no group lands in "More tools", so nothing is dropped.
 */

export type ToolGroup = { id: string; title: string; icon: CaseIconName; text: string; tools: string[] };

const groups: (Omit<ToolGroup, "tools"> & { match: RegExp })[] = [
  {
    id: "commerce",
    title: "E-commerce & bookings",
    icon: "cart",
    text: "Store, checkout, payments and reservations.",
    match: /woocommerce|shopify|wix ecommerce|checkout|paypal|cloudbeds|events calendar/i,
  },
  {
    id: "design",
    title: "Design & page building",
    icon: "layout",
    text: "Builders, layouts, sliders and custom content fields.",
    match:
      /elementor|bricks|divi|breakdance|wpbakery|shogun|genesis|slider|layerslider|elementskit|element pack|essential addons|jetengine|\bacf\b|swiper|framer motion|lenis|gallery/i,
  },
  {
    id: "seo",
    title: "SEO",
    icon: "search",
    text: "Search metadata, sitemaps and redirects.",
    match: /seo|rank math|redirection|permalink/i,
  },
  {
    id: "analytics",
    title: "Analytics & tracking",
    icon: "chart",
    text: "Traffic, events, pixels and call tracking.",
    match:
      /analytics|site kit|tag manager|segment|monsterinsights|matomo|clarity|pixel|adroll|calltracking|callgear/i,
  },
  {
    id: "testing",
    title: "Testing & conversion",
    icon: "split",
    text: "A/B tests, pop-ups and opt-in prompts.",
    match: /^convert$|vwo|optinmonster|convertbox|popup|boxzilla/i,
  },
  {
    id: "forms",
    title: "Forms & lead capture",
    icon: "form",
    text: "Contact, enquiry and sign-up forms.",
    match: /wpforms|formassembly|\bforms?\b|floating contact/i,
  },
  {
    id: "marketing",
    title: "Email, CRM & partners",
    icon: "mail",
    text: "Email marketing, CRM, customer messaging and affiliates.",
    match:
      /klaviyo(?! reviews)|hubspot|mailchimp|convertkit|\bkit\b|mailpoet|cleverreach|omnisend|marketo|braze|smtp|awin|impact|pretty links/i,
  },
  {
    id: "chat",
    title: "Chat & support",
    icon: "chat",
    text: "Live chat, messaging and help desk.",
    match: /chat|olark|intercom|help scout|whatsapp|chaty/i,
  },
  {
    id: "social",
    title: "Reviews & social",
    icon: "star",
    text: "Customer reviews, social feeds and comments.",
    match: /review|trustpilot|trustindex|instagram|social|smash balloon|disqus/i,
  },
  {
    id: "speed",
    title: "Speed & performance",
    icon: "gauge",
    text: "Caching, image optimisation and clean-up.",
    match: /rocket|cache|perfmatters|speed|smush|ewww|autoptimize|db cleaner/i,
  },
  {
    id: "security",
    title: "Security & privacy",
    icon: "shield",
    text: "Firewall, spam protection and cookie consent.",
    match: /wordfence|akismet|spam|cookie|onetrust|pandectes|complianz|security/i,
  },
];

const other = { id: "other", title: "More tools", icon: "sparkles" as const, text: "Other features and custom integrations." };

// The order a visitor meets each kind of tool: the pages are built, they
// capture and follow up leads, sell, support, earn trust and convert; behind
// the scenes the site is measured, found, kept fast and kept safe.
const flow: { id: string; stage: string }[] = [
  { id: "design", stage: "Build the pages" },
  { id: "forms", stage: "Capture enquiries" },
  { id: "marketing", stage: "Follow up" },
  { id: "commerce", stage: "Sell and book" },
  { id: "chat", stage: "Support visitors" },
  { id: "social", stage: "Build trust" },
  { id: "testing", stage: "Improve conversions" },
  { id: "analytics", stage: "Measure" },
  { id: "seo", stage: "Get found" },
  { id: "speed", stage: "Load fast" },
  { id: "security", stage: "Stay safe" },
  { id: "other", stage: "Extend" },
];

export type FlowGroup = ToolGroup & { stage: string };

/** The same groups in the order of the visitor's journey (see `flow`), each with its stage name. */
export function toolFlow(groups: ToolGroup[]): FlowGroup[] {
  return flow.flatMap(({ id, stage }) => {
    const group = groups.find((item) => item.id === id);
    return group ? [{ ...group, stage }] : [];
  });
}

/** The group a single tool belongs to. */
export function toolGroupOf(name: string) {
  return groups.find((item) => item.match.test(name)) ?? other;
}

/** The project's tools in groups, largest group first; "More tools" always last. */
export function groupTools(names: string[]): ToolGroup[] {
  const byId = new Map<string, ToolGroup>();
  for (const name of names) {
    const group = groups.find((item) => item.match.test(name)) ?? other;
    const entry = byId.get(group.id) ?? {
      id: group.id,
      title: group.title,
      icon: group.icon,
      text: group.text,
      tools: [],
    };
    if (!entry.tools.includes(name)) entry.tools.push(name);
    byId.set(group.id, entry);
  }
  return [...byId.values()].sort(
    (a, b) => Number(a.id === "other") - Number(b.id === "other") || b.tools.length - a.tools.length,
  );
}

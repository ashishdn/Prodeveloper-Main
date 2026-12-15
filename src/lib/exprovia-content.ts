import type { MegaMenu, ServicesMenuGroup } from "@/data/services-menu";
import { servicesMenu } from "@/data/services-menu";
import { solutionsMenu } from "@/data/solutions-menu";
import {
  arr,
  head,
  link,
  localHref,
  obj,
  str,
  strs,
  type IconItem,
  type Link,
  type SectionHead,
} from "@/lib/service-page";

/**
 * Normalisers for the Exprovia API's menus, solutions and insights
 * (fetched in src/lib/exprovia-api.ts). Every field is checked, so a missing
 * or malformed value drops out instead of breaking a page.
 */

const SLUG = /^[a-z0-9-]{1,200}$/;
const slugOf = (value: unknown) => {
  const slug = str(value);
  return SLUG.test(slug) ? slug : "";
};

// ---------- Header menus ----------

/** Fallback icons, for a category the API sends without one. */
const CATEGORY_ICONS: Record<string, string> = {
  "ai-agents-automation": "LuBot",
  "ai-web-product": "LuGlobe",
  "ai-commerce": "LuShoppingCart",
  "ai-integration-data": "LuPlug",
  "ai-growth-search": "LuTrendingUp",
  "ai-strategy-ops": "LuCompass",
};

/**
 * Services mega menu from service-categories/menu (null when empty). Each
 * group heading opens its category page; `icons` (category slug -> API icon,
 * from service-categories) keeps the menu's icons the same as the pages'.
 */
export function toServicesMenu(value: unknown, icons: Record<string, string> = {}): MegaMenu | null {
  const groups: ServicesMenuGroup[] = arr(value)
    .map((item) => {
      const raw = obj(item);
      const slug = slugOf(raw.slug);
      return {
        title: str(raw.name),
        icon: icons[slug] || CATEGORY_ICONS[slug] || "LuSparkles",
        ...(slug ? { href: `/services/${slug}/` } : {}),
        links: arr(raw.services)
          .map(obj)
          .filter((service) => service.hasPage !== false && slugOf(service.slug) && str(service.name))
          .map((service) => ({ label: str(service.name), href: `/services/${slugOf(service.slug)}/` })),
      };
    })
    .filter((group) => group.title && group.links.length);
  return groups.length ? { ...servicesMenu, groups } : null;
}

/** Solutions mega menu from solutions/menu (null when empty). */
export function toSolutionsMenu(value: unknown): MegaMenu | null {
  const groups: ServicesMenuGroup[] = arr(value)
    .map((item) => {
      const raw = obj(item);
      const href = str(raw.href);
      return {
        title: str(raw.label),
        icon: str(raw.icon) || "LuSparkles",
        ...(href ? { href: localHref(href) } : {}),
        links: arr(raw.solutions)
          .map(obj)
          .filter((solution) => slugOf(solution.slug) && str(solution.name))
          .map((solution) => ({ label: str(solution.name), href: `/solutions/${slugOf(solution.slug)}/` })),
      };
    })
    .filter((group) => group.title && group.links.length);
  return groups.length ? { ...solutionsMenu, groups } : null;
}

/** Service names by slug, from the services menu (for solution pages). */
export type ServiceRef = { slug: string; name: string; category: string };

export function toServiceRefs(value: unknown): ServiceRef[] {
  return arr(value).flatMap((item) => {
    const raw = obj(item);
    return arr(raw.services)
      .map(obj)
      .filter((service) => slugOf(service.slug) && str(service.name) && service.hasPage !== false)
      .map((service) => ({ slug: slugOf(service.slug), name: str(service.name), category: str(raw.name) }));
  });
}

// ---------- Solutions ----------

export type SolutionCard = {
  slug: string;
  name: string;
  icon: string;
  summary: string;
};

export type SolutionGroup = {
  id: string;
  anchor: string;
  label: string;
  title: string;
  intro: string;
  icon: string;
  statLabel: string;
  badge: string;
  solutions: SolutionCard[];
};

function solutionCard(value: unknown): SolutionCard | null {
  const raw = obj(value);
  const slug = slugOf(raw.slug);
  const name = str(raw.name);
  return slug && name ? { slug, name, icon: str(raw.icon) || "LuSparkles", summary: str(raw.summary) } : null;
}

/** The solutions listing (solutions), groups in the API's order. */
export function toSolutionGroups(value: unknown): SolutionGroup[] {
  return arr(value)
    .map((item, index) => {
      const raw = obj(item);
      const id = slugOf(raw.id) || `group-${index + 1}`;
      return {
        order: typeof raw.order === "number" ? raw.order : index + 1,
        group: {
          id,
          anchor: slugOf(raw.anchor) || id,
          label: str(raw.label),
          title: str(raw.title) || str(raw.label),
          intro: str(raw.intro),
          icon: str(raw.icon) || "LuSparkles",
          statLabel: str(raw.statLabel),
          badge: str(raw.badge),
          solutions: arr(raw.solutions)
            .map(solutionCard)
            .filter((card): card is SolutionCard => Boolean(card)),
        },
      };
    })
    .filter(({ group }) => group.title && group.solutions.length)
    .sort((a, b) => a.order - b.order)
    .map(({ group }) => group);
}

export type Stat = { value: string; label: string };

export type SolutionPage = {
  slug: string;
  name: string;
  group: string;
  icon: string;
  summary: string;
  seo: { title: string; description: string };
  hero: { eyebrow: string; heading: string; intro: string; highlights: string[]; stats: Stat[] };
  challenges: SectionHead & { items: { title: string; description: string }[] };
  capabilities: SectionHead & { items: IconItem[] };
  process: SectionHead & { steps: { title: string; description: string; duration: string }[] };
  results: SectionHead & { items: Stat[]; note: string };
  serviceIds: string[];
  faqs: SectionHead & { items: { question: string; answer: string }[] };
  related: string[];
  cta: { heading: string; text: string; primary?: Link; highlights: string[] };
};

function stats(value: unknown): Stat[] {
  return arr(value)
    .map((item) => {
      const raw = obj(item);
      return { value: str(raw.value), label: str(raw.label) };
    })
    .filter((item) => item.value && item.label);
}

function titled(value: unknown) {
  return arr(value)
    .map((item) => {
      const raw = obj(item);
      return { title: str(raw.title), description: str(raw.description) };
    })
    .filter((item) => item.title);
}

/** One solution page (solutions/<slug>), or null when it has no name. */
export function toSolutionPage(value: unknown): SolutionPage | null {
  const raw = obj(value);
  const slug = slugOf(raw.slug);
  const name = str(raw.name);
  if (!slug || !name) return null;
  const hero = obj(raw.hero);
  const seo = obj(raw.seo);
  const challenges = obj(raw.challenges);
  const capabilities = obj(raw.capabilities);
  const process = obj(raw.process);
  const results = obj(raw.results);
  const faqs = obj(raw.faqs);
  const cta = obj(raw.cta);
  return {
    slug,
    name,
    group: str(raw.group),
    icon: str(raw.icon) || "LuSparkles",
    summary: str(raw.summary),
    seo: { title: str(seo.title), description: str(seo.description) },
    hero: {
      eyebrow: str(hero.eyebrow),
      heading: str(hero.heading) || name,
      intro: str(hero.intro) || str(raw.summary),
      highlights: strs(hero.highlights),
      stats: stats(hero.stats),
    },
    challenges: { ...head(challenges), items: titled(challenges.items) },
    capabilities: {
      ...head(capabilities),
      items: arr(capabilities.items)
        .map((item) => {
          const entry = obj(item);
          return { icon: str(entry.icon) || "LuSparkles", title: str(entry.title), description: str(entry.description) };
        })
        .filter((item) => item.title),
    },
    process: {
      ...head(process),
      steps: arr(process.steps)
        .map((item) => {
          const entry = obj(item);
          return { title: str(entry.title), description: str(entry.description), duration: str(entry.duration) };
        })
        .filter((item) => item.title),
    },
    results: { ...head(results), items: stats(results.items), note: str(results.note) },
    serviceIds: arr(raw.serviceIds).map(slugOf).filter(Boolean),
    faqs: {
      ...head(faqs),
      items: arr(faqs.items)
        .map((item) => {
          const entry = obj(item);
          return { question: str(entry.question), answer: str(entry.answer) };
        })
        .filter((item) => item.question && item.answer),
    },
    related: arr(raw.related).map(slugOf).filter((item) => item && item !== slug),
    cta: {
      heading: str(cta.heading),
      text: str(cta.text),
      primary: link(cta.primary),
      highlights: strs(cta.highlights),
    },
  };
}

// ---------- Insights ----------
// Field names checked against the live API (50 articles, December 2026).
// A list item: slug, title, excerpt, category (a slug), color, cover
// { src, alt }, publishedAt, readMinutes, author { name, role, avatarUrl }.
// One article adds seo, takeaways, faqs, related (slugs) and body: a list of
// blocks (paragraph, heading, list, table, image, code, callout) whose text
// uses **bold** and [links](url) (rendered by components/insights/InsightText).

export type InsightImage = { src: string; alt: string };

export type InsightAuthor = { name: string; role: string; avatarUrl?: string };

export type InsightCard = {
  slug: string;
  title: string;
  summary: string;
  image?: InsightImage;
  /** Category slug, e.g. "web-development". */
  category: string;
  /** Category for people, e.g. "Web Development". */
  categoryLabel: string;
  /** The category's accent colour from the API (#rrggbb). */
  color?: string;
  date: string;
  readMinutes: number | null;
  author: InsightAuthor | null;
  featured: boolean;
};

export type InsightBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; id: string; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; header: string[]; rows: string[][] }
  | { type: "image"; src: string; alt: string; caption: string }
  | { type: "code"; language: string; code: string }
  | { type: "callout"; title: string; text: string };

export type Insight = InsightCard & {
  blocks: InsightBlock[];
  /** Older format: the whole body as one HTML or text string. */
  html: string;
  takeaways: string[];
  faqs: { question: string; answer: string }[];
  /** Slugs of related articles. */
  related: string[];
  seo: { title: string; description: string; keywords: string[] };
};

const first = (raw: Record<string, unknown>, keys: string[]) => {
  for (const key of keys) {
    const value = raw[key];
    if (typeof value === "string" && value.trim()) return str(value);
    if (typeof value === "number") return String(value);
    const nested = obj(value);
    const text = str(nested.name) || str(nested.title) || str(nested.label) || str(nested.rendered) || str(nested.url);
    if (text) return text;
  }
  return "";
};

const httpUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined;
  }
};

const INSIGHT_CATEGORIES: Record<string, string> = {
  "web-development": "Web Development",
  "ai-agents": "AI Agents",
  "mobile-desktop": "Mobile & Desktop",
  "saas-product": "SaaS & Product",
  "engineering-delivery": "Engineering & Delivery",
  "automation-integrations": "Automation & Integrations",
};
const ACRONYMS = new Set(["ai", "api", "crm", "saas", "seo", "ui", "ux", "cms"]);

/** "web-development" as "Web Development" (known categories have a set name). */
export function insightCategoryLabel(slug: string) {
  if (INSIGHT_CATEGORIES[slug]) return INSIGHT_CATEGORIES[slug];
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => (ACRONYMS.has(word) ? word.toUpperCase() : word[0].toUpperCase() + word.slice(1)))
    .join(" ");
}

/**
 * A Cloudinary image at a given width, in the browser's best format
 * (f_auto, q_auto). Other hosts are returned as they are.
 */
export function sizedImage(src: string, width: number) {
  return src.replace(
    /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?![a-z]{1,3}_[^/]*\/)/,
    `$1f_auto,q_auto,c_limit,w_${width}/`,
  );
}

function insightImage(value: unknown, fallbackAlt: string): InsightImage | undefined {
  const raw = obj(value);
  const src = httpUrl(typeof value === "string" ? str(value) : str(raw.src) || str(raw.url));
  return src ? { src, alt: str(raw.alt) || fallbackAlt } : undefined;
}

function insightAuthor(value: unknown): InsightAuthor | null {
  if (typeof value === "string") return str(value) ? { name: str(value), role: "" } : null;
  const raw = obj(value);
  const name = str(raw.name);
  if (!name) return null;
  const avatarUrl = httpUrl(str(raw.avatarUrl));
  return { name, role: str(raw.role), ...(avatarUrl ? { avatarUrl } : {}) };
}

function insightCard(value: unknown): InsightCard | null {
  const raw = obj(value);
  const slug = slugOf(raw.slug);
  const title = first(raw, ["title", "name", "heading"]);
  if (!slug || !title) return null;
  const category = slugOf(raw.category) || slugOf(obj(raw.category).slug);
  const color = str(raw.color);
  const minutes = Number(raw.readMinutes ?? raw.readingMinutes ?? raw.readTime ?? raw.readingTime);
  return {
    slug,
    title,
    summary: first(raw, ["excerpt", "summary", "description", "intro"]),
    image: insightImage(raw.cover ?? raw.coverImage ?? raw.image ?? raw.imageUrl, title),
    category,
    categoryLabel: category ? insightCategoryLabel(category) : first(raw, ["category"]),
    ...(/^#[0-9a-f]{6}$/i.test(color) ? { color } : {}),
    date: first(raw, ["publishedAt", "date", "createdAt"]),
    readMinutes: Number.isFinite(minutes) && minutes > 0 ? Math.round(minutes) : null,
    author: insightAuthor(raw.author),
    featured: raw.featured === true,
  };
}

/** The insights listing, newest first. The API may wrap the list ({ items: [...] }). */
export function toInsightCards(value: unknown): InsightCard[] {
  const list = Array.isArray(value) ? value : arr(obj(value).items ?? obj(value).articles ?? obj(value).posts);
  return list
    .map(insightCard)
    .filter((card): card is InsightCard => Boolean(card))
    .sort((a, b) => b.date.localeCompare(a.date));
}

const anchorId = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

function insightBlock(value: unknown): InsightBlock | null {
  const raw = obj(value);
  const text = str(raw.text);
  switch (raw.type) {
    case "paragraph":
      return text ? { type: "paragraph", text } : null;
    case "heading":
      return text
        ? { type: "heading", level: raw.level === 3 ? 3 : 2, id: anchorId(str(raw.id) || text), text }
        : null;
    case "list": {
      const items = strs(raw.items);
      return items.length ? { type: "list", ordered: raw.ordered === true, items } : null;
    }
    case "table": {
      const header = arr(raw.header).map((cell) => str(cell));
      const rows = arr(raw.rows)
        .map((row) => arr(row).map((cell) => str(cell)))
        .filter((row) => row.some(Boolean));
      return rows.length ? { type: "table", header, rows } : null;
    }
    case "image": {
      const src = httpUrl(str(raw.src) || str(raw.url));
      return src ? { type: "image", src, alt: str(raw.alt), caption: str(raw.caption) } : null;
    }
    case "code": {
      // Kept as sent: indentation and line breaks matter here.
      const code = typeof raw.code === "string" ? raw.code.replace(/^\n+|\s+$/g, "") : "";
      return code ? { type: "code", language: str(raw.language).toLowerCase(), code } : null;
    }
    case "callout":
      return text ? { type: "callout", title: str(raw.title), text } : null;
    default:
      return text ? { type: "paragraph", text } : null;
  }
}

export function toInsight(value: unknown): Insight | null {
  const card = insightCard(value);
  if (!card) return null;
  const raw = obj(value);
  const seo = obj(raw.seo);
  const seen = new Set<string>();
  const blocks = arr(raw.body)
    .map(insightBlock)
    .filter((block): block is InsightBlock => Boolean(block))
    // The cover is shown in the hero; most articles repeat it in the body.
    .filter((block) => !(block.type === "image" && block.src === card.image?.src && !block.caption))
    // Headings are anchors for the contents list: every id once.
    .map((block) => {
      if (block.type !== "heading") return block;
      let id = block.id || "section";
      for (let n = 2; seen.has(id); n += 1) id = `${block.id}-${n}`;
      seen.add(id);
      return { ...block, id };
    });
  return {
    ...card,
    blocks,
    html: typeof raw.body === "string" ? raw.body : first(raw, ["content", "html"]),
    takeaways: strs(raw.takeaways),
    faqs: arr(raw.faqs)
      .map(obj)
      .map((faq) => ({ question: str(faq.question), answer: str(faq.answer) }))
      .filter((faq) => faq.question && faq.answer),
    related: arr(raw.related)
      .map((item) => slugOf(typeof item === "string" ? item : obj(item).slug))
      .filter(Boolean),
    seo: { title: str(seo.title), description: str(seo.description), keywords: strs(seo.keywords) },
  };
}

/** "2026-12-12" as "12 Dec 2026"; anything unparseable as it came. */
export function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

// ---------- Service categories ----------

export type CategoryService = {
  slug: string;
  title: string;
  summary: string;
  icon: string;
  points: string[];
};

export type ServiceCategory = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** The shorter text for cards (cardDescription), else the description. */
  summary: string;
  tags: string[];
  icon: string;
  imageUrl?: string;
  featured: boolean;
  services: CategoryService[];
};

/** One category from service-categories (list or detail); null if unusable. */
export function toServiceCategory(value: unknown): ServiceCategory | null {
  const raw = obj(value);
  const slug = slugOf(raw.slug);
  const name = str(raw.name);
  if (!slug || !name) return null;
  const icon = str(raw.icon) || CATEGORY_ICONS[slug] || "LuSparkles";
  const description = str(raw.description);
  return {
    slug,
    name,
    tagline: str(raw.tagline),
    description,
    summary: str(raw.cardDescription) || description,
    tags: strs(raw.tags),
    icon,
    imageUrl: httpUrl(str(raw.imageUrl)),
    featured: raw.isFeatured === true,
    services: arr(raw.services)
      .map(obj)
      .filter((service) => service.pagePublished !== false && slugOf(service.slug) && (str(service.title) || str(service.name)))
      .map((service) => ({
        slug: slugOf(service.slug),
        title: str(service.title) || str(service.name),
        summary: str(service.shortDescription) || str(service.description),
        icon: str(service.icon) || icon,
        points: strs(service.cardPoints),
      })),
  };
}

export function toServiceCategories(value: unknown): ServiceCategory[] {
  return arr(value)
    .map(toServiceCategory)
    .filter((category): category is ServiceCategory => Boolean(category?.services.length));
}

// ---------- Case studies ----------

export type CaseStudyCard = {
  slug: string;
  title: string;
  summary: string;
  imageUrl?: string;
  imageAlt: string;
  client: string;
  /** Delivery time ("12 weeks"), when the API gives one. */
  duration: string;
  /** A demonstration or concept project, not delivered client work. */
  demo: boolean;
  industry: string;
  date: string;
  /** Headline numbers ("62%" / "questions resolved", optional detail line). */
  metrics: { value: string; label: string; detail: string }[];
  tags: string[];
};

export type CaseStudySection = { heading: string; body: string; items: string[] };

type Labelled = { label: string; detail: string };
type Titled = { title: string; detail: string };

/** One content block of a case study chapter, as the API's `phases[].sections[].blocks[]` sends it. */
export type CaseStudyBlock =
  | { type: "paragraph"; text: string }
  | { type: "facts"; layout: "list" | "cards"; items: Labelled[] }
  | { type: "comparison"; before: { label: string; steps: string[] }; after: { label: string; steps: string[] } }
  | { type: "table"; caption: string; columns: string[]; rows: string[][]; badges: number[] }
  | {
      type: "riskMatrix";
      matrixCaption: string;
      registerCaption: string;
      risks: { name: string; likelihood: string; impact: string; severity: string; mitigation: string; recovery: string }[];
    }
  | {
      type: "decisions";
      items: { title: string; problem: string; options: string; approach: string; rationale: string; tradeoffs: string }[];
    }
  | {
      type: "architecture";
      caption: string;
      flow: (
        | ({ kind: "node"; tags: string[] } & Titled)
        | { kind: "branches"; items: (Titled & { steps: string[] })[] }
      )[];
    }
  | { type: "disclosure"; summary: string; text: string }
  | { type: "workflow"; label: string; steps: string[] }
  | {
      type: "chatWireframe";
      caption: string;
      assistantName: string;
      assistantStatus: string;
      greeting: string;
      shortcuts: string[];
      placeholder: string;
      notes: Titled[];
    }
  | { type: "timeline"; items: (Titled & { when: string })[] }
  | {
      type: "chatDemo";
      title: string;
      badge: string;
      assistantName: string;
      scenarios: { name: string; title: string; question: string; answer: string; source: string; steps: string[] }[];
    }
  | { type: "adminPreview"; caption: string; panels: { title: string; items: { label: string; status: string }[] }[] }
  | { type: "metrics" }
  | { type: "distribution"; caption: string; segments: { value: number; label: string }[] }
  | { type: "cta" };

export type CaseStudyChapter = {
  id: string;
  navLabel: string;
  title: string;
  intro: string;
  blocks: CaseStudyBlock[];
};

export type CaseStudyPhase = { title: string; summary: string; chapters: CaseStudyChapter[] };

export type CaseStudy = CaseStudyCard & {
  eyebrow: string;
  coverCaption: string;
  /** "At a glance" facts from the API hero (Industry, Platform, ...). */
  facts: { label: string; value: string }[];
  phases: CaseStudyPhase[];
  liveUrl?: string;
  services: string[];
  challenge?: CaseStudySection;
  solution?: CaseStudySection;
  /** Any other long text, HTML or plain, as the API sends it. */
  body: string;
  gallery: string[];
  testimonial?: { quote: string; author: string; role: string };
  seo: { title: string; description: string };
};

const names = (value: unknown) =>
  arr(value)
    .map((item) => (typeof item === "string" ? str(item) : first(obj(item), ["name", "title", "label"])))
    .filter(Boolean);

const imageOf = (value: unknown) =>
  typeof value === "string" ? httpUrl(str(value)) : httpUrl(first(obj(value), ["url", "src", "secure_url"]));

function metricsOf(value: unknown) {
  const list = Array.isArray(value) ? value : arr(obj(value).items ?? obj(value).stats);
  return list
    .map((item) => {
      const raw = obj(item);
      return {
        value: first(raw, ["value", "metric", "number", "stat"]),
        label: first(raw, ["label", "title", "description", "text"]),
        detail: str(raw.detail),
      };
    })
    .filter((metric) => metric.value && metric.label)
    .slice(0, 6);
}

function sectionOf(value: unknown, fallbackHeading: string): CaseStudySection | undefined {
  if (typeof value === "string") return str(value) ? { heading: fallbackHeading, body: str(value), items: [] } : undefined;
  const raw = obj(value);
  const section = {
    heading: first(raw, ["heading", "title"]) || fallbackHeading,
    body: first(raw, ["body", "text", "description", "content", "intro"]),
    items: names(raw.items ?? raw.points ?? raw.bullets),
  };
  return section.body || section.items.length ? section : undefined;
}

function caseStudyCard(value: unknown): CaseStudyCard | null {
  const raw = obj(value);
  const slug = slugOf(raw.slug);
  const title = first(raw, ["title", "headline", "name", "heading"]);
  if (!slug || !title) return null;
  const cover = raw.cover ?? raw.coverImageUrl ?? raw.coverImage ?? raw.imageUrl ?? raw.image ?? raw.thumbnail ?? raw.featuredImage;
  return {
    slug,
    title,
    summary: first(raw, ["summary", "excerpt", "shortDescription", "subtitle", "description"]),
    imageUrl: imageOf(cover),
    imageAlt: str(obj(cover).alt),
    duration: first(raw, ["duration", "timeline"]),
    demo: raw.demo === true,
    client: first(raw, ["client", "clientName", "company"]),
    industry: first(raw, ["industry", "category", "sector"]),
    date: first(raw, ["completedAt", "publishedAt", "date", "year", "createdAt"]),
    metrics: metricsOf(raw.metrics ?? raw.results ?? raw.stats ?? raw.outcomes),
    tags: names(raw.technologies ?? raw.techStack ?? raw.tools ?? raw.tags).slice(0, 12),
  };
}

/** The case studies listing. The API may wrap the list ({ items: [...] }). */
export function toCaseStudyCards(value: unknown): CaseStudyCard[] {
  const list = Array.isArray(value) ? value : arr(obj(value).items ?? obj(value).caseStudies);
  return list.map(caseStudyCard).filter((card): card is CaseStudyCard => Boolean(card));
}

const labelled = (value: unknown): Labelled[] =>
  arr(value)
    .map((item) => ({ label: str(obj(item).label), detail: str(obj(item).detail) }))
    .filter((item) => item.label && item.detail);

const titledItem = (value: unknown): Titled => ({ title: str(obj(value).title), detail: str(obj(value).detail) });

const steps = (value: unknown) => ({ label: str(obj(value).label), steps: strs(obj(value).steps) });

/** One block, checked field by field; unknown or empty blocks drop out. */
function caseStudyBlock(value: unknown): CaseStudyBlock | null {
  const raw = obj(value);
  switch (raw.type) {
    case "paragraph": {
      const text = str(raw.text);
      return text ? { type: "paragraph", text } : null;
    }
    case "facts": {
      const items = labelled(raw.items);
      return items.length ? { type: "facts", layout: raw.layout === "cards" ? "cards" : "list", items } : null;
    }
    case "comparison": {
      const before = steps(raw.before);
      const after = steps(raw.after);
      return before.steps.length && after.steps.length ? { type: "comparison", before, after } : null;
    }
    case "table": {
      const columns = strs(raw.columns);
      const rows = arr(raw.rows)
        .map((row) => arr(row).map((cell) => str(cell)))
        .filter((row) => row.length === columns.length);
      const badges = strs(raw.badgeColumns)
        .map((name) => columns.indexOf(name))
        .filter((index) => index > 0);
      return columns.length && rows.length ? { type: "table", caption: str(raw.caption), columns, rows, badges } : null;
    }
    case "riskMatrix": {
      const risks = arr(raw.risks)
        .map((item) => {
          const risk = obj(item);
          return {
            name: str(risk.name),
            likelihood: str(risk.likelihood),
            impact: str(risk.impact),
            severity: str(risk.severity),
            mitigation: str(risk.mitigation),
            recovery: str(risk.recovery),
          };
        })
        .filter((risk) => risk.name);
      return risks.length
        ? { type: "riskMatrix", matrixCaption: str(raw.matrixCaption), registerCaption: str(raw.registerCaption), risks }
        : null;
    }
    case "decisions": {
      const items = arr(raw.items)
        .map((item) => {
          const decision = obj(item);
          return {
            title: str(decision.title),
            problem: str(decision.problem),
            options: str(decision.options),
            approach: str(decision.approach),
            rationale: str(decision.rationale),
            tradeoffs: str(decision.tradeoffs),
          };
        })
        .filter((decision) => decision.title);
      return items.length ? { type: "decisions", items } : null;
    }
    case "architecture": {
      const flow = arr(raw.flow)
        .map((item) => {
          const step = obj(item);
          if (step.kind === "branches") {
            const items = arr(step.items)
              .map((branch) => ({ ...titledItem(branch), steps: strs(obj(branch).steps) }))
              .filter((branch) => branch.title);
            return items.length ? { kind: "branches" as const, items } : null;
          }
          const node = titledItem(step);
          return node.title ? { kind: "node" as const, ...node, tags: strs(step.tags) } : null;
        })
        .filter((step) => step !== null);
      return flow.length ? { type: "architecture", caption: str(raw.caption), flow } : null;
    }
    case "disclosure": {
      const text = str(raw.text);
      return text ? { type: "disclosure", summary: str(raw.summary) || "More detail", text } : null;
    }
    case "workflow": {
      const list = strs(raw.steps);
      return list.length ? { type: "workflow", label: str(raw.label), steps: list } : null;
    }
    case "chatWireframe":
      return {
        type: "chatWireframe",
        caption: str(raw.caption),
        assistantName: str(raw.assistantName) || "Assistant",
        assistantStatus: str(raw.assistantStatus),
        greeting: str(raw.greeting),
        shortcuts: strs(raw.shortcuts),
        placeholder: str(raw.placeholder) || "Type a message...",
        notes: arr(raw.notes)
          .map(titledItem)
          .filter((note) => note.title),
      };
    case "timeline": {
      const items = arr(raw.items)
        .map((item) => ({ ...titledItem(item), when: str(obj(item).when) }))
        .filter((item) => item.title);
      return items.length ? { type: "timeline", items } : null;
    }
    case "chatDemo": {
      const scenarios = arr(raw.scenarios)
        .map((item) => {
          const scenario = obj(item);
          return {
            name: str(scenario.name),
            title: str(scenario.title),
            question: str(scenario.question),
            answer: str(scenario.answer),
            source: str(scenario.source),
            steps: strs(scenario.steps),
          };
        })
        .filter((scenario) => scenario.name && scenario.question && scenario.answer);
      return scenarios.length
        ? {
            type: "chatDemo",
            title: str(raw.title),
            badge: str(raw.badge),
            assistantName: str(raw.assistantName) || "Assistant",
            scenarios,
          }
        : null;
    }
    case "adminPreview": {
      const panels = arr(raw.panels)
        .map((item) => ({
          title: str(obj(item).title),
          items: arr(obj(item).items)
            .map((row) => ({ label: str(obj(row).label), status: str(obj(row).status) }))
            .filter((row) => row.label),
        }))
        .filter((panel) => panel.title && panel.items.length);
      return panels.length ? { type: "adminPreview", caption: str(raw.caption), panels } : null;
    }
    case "distribution": {
      const segments = arr(raw.segments)
        .map((item) => ({ value: Number(obj(item).value), label: str(obj(item).label) }))
        .filter((segment) => Number.isFinite(segment.value) && segment.value > 0 && segment.label);
      return segments.length ? { type: "distribution", caption: str(raw.caption), segments } : null;
    }
    case "metrics":
      return { type: "metrics" };
    case "cta":
      return { type: "cta" };
    default:
      return null;
  }
}

function caseStudyPhases(value: unknown): CaseStudyPhase[] {
  return arr(value)
    .map((item) => {
      const phase = obj(item);
      const chapters = arr(phase.sections)
        .map((entry) => {
          const section = obj(entry);
          const title = str(section.title);
          return {
            id: anchorId(str(section.id) || title),
            navLabel: str(section.navLabel) || title,
            title,
            intro: str(section.intro),
            blocks: arr(section.blocks)
              .map(caseStudyBlock)
              .filter((block): block is CaseStudyBlock => block !== null),
          };
        })
        .filter((chapter) => chapter.id && chapter.title && (chapter.intro || chapter.blocks.length));
      return { title: str(phase.title), summary: str(phase.summary), chapters };
    })
    .filter((phase) => phase.title && phase.chapters.length);
}

export function toCaseStudy(value: unknown): CaseStudy | null {
  const card = caseStudyCard(value);
  if (!card) return null;
  const raw = obj(value);
  const hero = obj(raw.hero);
  const facts = arr(hero.facts)
    .map((item) => ({ label: str(obj(item).label), value: str(obj(item).value) }))
    .filter((fact) => fact.label && fact.value);
  const fact = (pattern: RegExp) => facts.find((item) => pattern.test(item.label))?.value ?? "";
  const industry = fact(/^industry$/i);
  const duration = card.duration || fact(/delivery|timeline|duration/i);
  // The API may flag a demonstration only in its facts ("Project type: Fictional product demonstration").
  const demo = card.demo || facts.some((item) => /fictional|demonstration|concept/i.test(item.value));
  const seo = obj(raw.seo);
  const quote = obj(raw.testimonial ?? raw.review);
  const testimonial = {
    quote: first(quote, ["quote", "text", "content"]),
    author: first(quote, ["author", "name", "authorName"]),
    role: first(quote, ["role", "position", "company"]),
  };
  return {
    ...card,
    industry: card.industry || industry,
    duration: /\d/.test(duration) && duration.length < 24 ? duration : "",
    demo,
    eyebrow: str(hero.eyebrow),
    coverCaption: str(hero.coverCaption),
    facts,
    phases: caseStudyPhases(raw.phases),
    liveUrl: httpUrl(first(raw, ["liveUrl", "websiteUrl", "projectUrl", "url"])),
    services: names(raw.services),
    challenge: sectionOf(raw.challenge ?? raw.problem, "The challenge"),
    solution: sectionOf(raw.solution ?? raw.approach, "The solution"),
    body: first(raw, ["content", "body", "html"]),
    gallery: arr(raw.gallery ?? raw.images)
      .map(imageOf)
      .filter((src): src is string => Boolean(src))
      .slice(0, 8),
    ...(testimonial.quote ? { testimonial } : {}),
    seo: { title: str(seo.title), description: str(seo.description) },
  };
}

// ---------- Reviews ----------

export type ReviewTone = "p" | "s" | "t";

export type Review = {
  id: string;
  name: string;
  /** The short line under the name; null when the API has none. */
  project: string | null;
  quote: string;
  /** 1 to 5. */
  rating: number;
  avatarUrl?: string;
  /** Background of the initial when there is no photo. */
  tone?: ReviewTone;
  /** Optional hex colour for the initial, set in the dashboard. */
  color?: string;
  featured: boolean;
};

export type ReviewSummary = { average: number; count: number };

/** Average and count worked out from the reviews themselves; null for none. */
export function summarizeReviews(reviews: Review[]): ReviewSummary | null {
  if (!reviews.length) return null;
  const total = reviews.reduce((sum, item) => sum + item.rating, 0);
  return { average: total / reviews.length, count: reviews.length };
}

function review(value: unknown): Review | null {
  const raw = obj(value);
  const name = str(raw.name);
  const quote = str(raw.quote);
  if (!name || !quote) return null;
  const rating = Math.round(Number(raw.rating));
  const avatar = httpUrl(str(raw.avatarUrl));
  const tone = str(raw.tone);
  const color = str(raw.color);
  return {
    id: str(raw.id) || `${name}-${quote.slice(0, 24)}`,
    name,
    project: str(raw.project) || null,
    quote,
    rating: Number.isFinite(rating) ? Math.min(5, Math.max(1, rating)) : 5,
    ...(avatar ? { avatarUrl: avatar } : {}),
    ...(tone === "p" || tone === "s" || tone === "t" ? { tone } : {}),
    ...(/^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(color) ? { color } : {}),
    featured: raw.featured === true,
  };
}

/** Reviews in the order the API sends them (set in the dashboard). */
export function toReviews(value: unknown): Review[] {
  const seen = new Set<string>();
  const reviews: Review[] = [];
  for (const item of arr(value).map(review)) {
    if (!item || seen.has(item.id)) continue;
    seen.add(item.id);
    reviews.push(item);
  }
  return reviews;
}

/** The summary, or null when there is no average or no live review. */
export function toReviewSummary(value: unknown): ReviewSummary | null {
  const raw = obj(value);
  const average = raw.average === null ? NaN : Number(raw.average);
  const count = Math.floor(Number(raw.count));
  if (!Number.isFinite(average) || average <= 0 || !Number.isFinite(count) || count <= 0) return null;
  return { average: Math.min(5, average), count };
}

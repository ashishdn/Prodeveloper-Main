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
// No article has been published through the API yet, so the field names
// below follow the API's other content (slug, title or name, summary or
// excerpt...) and accept the usual alternatives. Check them against the
// first real article.

export type InsightCard = {
  slug: string;
  title: string;
  summary: string;
  imageUrl?: string;
  category: string;
  date: string;
  readingTime: string;
  author: string;
};

export type Insight = InsightCard & {
  /** HTML or plain text, as the API sends it. */
  body: string;
  tags: string[];
  seo: { title: string; description: string };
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

function insightCard(value: unknown): InsightCard | null {
  const raw = obj(value);
  const slug = slugOf(raw.slug);
  const title = first(raw, ["title", "name", "heading"]);
  if (!slug || !title) return null;
  const minutes = raw.readingTime ?? raw.readTime ?? raw.readingMinutes;
  return {
    slug,
    title,
    summary: first(raw, ["summary", "excerpt", "description", "intro"]),
    imageUrl: httpUrl(first(raw, ["imageUrl", "coverImage", "image", "thumbnail", "featuredImage"])),
    category: first(raw, ["category", "categoryName", "topic"]),
    date: first(raw, ["publishedAt", "date", "createdAt", "updatedAt"]),
    readingTime: typeof minutes === "number" ? `${minutes} min read` : str(minutes),
    author: first(raw, ["author", "authorName"]),
  };
}

/** The insights listing. The API may wrap the list ({ items: [...] }). */
export function toInsightCards(value: unknown): InsightCard[] {
  const list = Array.isArray(value) ? value : arr(obj(value).items ?? obj(value).articles ?? obj(value).posts);
  return list.map(insightCard).filter((card): card is InsightCard => Boolean(card));
}

export function toInsight(value: unknown): Insight | null {
  const card = insightCard(value);
  if (!card) return null;
  const raw = obj(value);
  const seo = obj(raw.seo);
  return {
    ...card,
    body: first(raw, ["content", "body", "html", "text"]),
    tags: arr(raw.tags)
      .map((tag) => (typeof tag === "string" ? str(tag) : str(obj(tag).name)))
      .filter(Boolean),
    seo: { title: str(seo.title), description: str(seo.description) },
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
  client: string;
  industry: string;
  date: string;
  /** Headline numbers ("+42%" / "more leads"). */
  metrics: { value: string; label: string }[];
  tags: string[];
};

export type CaseStudySection = { heading: string; body: string; items: string[] };

export type CaseStudy = CaseStudyCard & {
  liveUrl?: string;
  duration: string;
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
      return { value: first(raw, ["value", "metric", "number", "stat"]), label: first(raw, ["label", "title", "description", "text"]) };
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
  const title = first(raw, ["title", "name", "heading"]);
  if (!slug || !title) return null;
  return {
    slug,
    title,
    summary: first(raw, ["summary", "excerpt", "shortDescription", "subtitle", "description"]),
    imageUrl: imageOf(raw.coverImageUrl ?? raw.coverImage ?? raw.imageUrl ?? raw.image ?? raw.thumbnail ?? raw.featuredImage),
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

export function toCaseStudy(value: unknown): CaseStudy | null {
  const card = caseStudyCard(value);
  if (!card) return null;
  const raw = obj(value);
  const seo = obj(raw.seo);
  const quote = obj(raw.testimonial ?? raw.review);
  const testimonial = {
    quote: first(quote, ["quote", "text", "content"]),
    author: first(quote, ["author", "name", "authorName"]),
    role: first(quote, ["role", "position", "company"]),
  };
  return {
    ...card,
    liveUrl: httpUrl(first(raw, ["liveUrl", "websiteUrl", "projectUrl", "url"])),
    duration: first(raw, ["duration", "timeline"]),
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

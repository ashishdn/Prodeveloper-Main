/**
 * Single service page content from the Exprovia public API
 * (GET {BACKEND_API_URL}/service-pages/{slug}). The API is read on the server
 * only (src/lib/exprovia-api.ts); this file holds the shapes the page renders
 * and turns the raw JSON into them, so a missing or malformed field becomes
 * an empty value instead of a crash.
 */

export type Link = { label: string; href: string };
export type IconItem = { icon: string; title: string; description: string };
export type SectionHead = { eyebrow: string; heading: string; intro: string; navLabel?: string };

export type ServicePage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  hero: SectionHead & { primary?: Link; secondary?: Link; highlights: string[] };
  facts: { value: string; label: string }[];
  problems: SectionHead & {
    labels: { before: string; after: string };
    items: { before: string; after: string }[];
  };
  useCases: SectionHead & { items: (IconItem & { examples: string[] })[] };
  features: SectionHead & { items: IconItem[] };
  architecture: SectionHead & {
    note?: string;
    stages: { label: string; title: string; items: string[] }[];
  };
  integrations: SectionHead & {
    groups: { title: string; icon: string; description: string; items: { name: string; icon: string }[] }[];
    note?: string;
    custom?: { heading: string; description: string; link?: Link };
  };
  process: SectionHead & {
    steps: {
      title: string;
      icon: string;
      timing: string;
      /** First and last week, when the step has fixed timing. */
      weeks?: [number, number];
      description: string;
      deliverables: string[];
    }[];
  };
  engagements: SectionHead & {
    note?: string;
    plans: {
      name: string;
      badge?: string;
      price: string;
      timing: string;
      description: string;
      includes: string[];
      cta?: Link;
      featured: boolean;
    }[];
  };
  trust: SectionHead & { items: IconItem[] };
  faq: SectionHead & { items: { question: string; answer: string }[] };
};

/** A sibling service in the same API category. */
export type RelatedService = { slug: string; title: string; description: string };

export type Raw = Record<string, unknown>;

export const obj = (value: unknown): Raw =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Raw) : {};
export const arr = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
// The CMS sometimes leaves a stray trailing backslash ("Slack or Teams\").
export const str = (value: unknown): string =>
  typeof value === "string" ? value.replace(/\\+$/, "").trim() : "";
export const strs = (value: unknown): string[] => arr(value).map(str).filter(Boolean);
const optional = (value: unknown) => str(value) || undefined;

/**
 * Links inside the CMS point at the Exprovia site. On this site the contact
 * form is on the home page (/#contact), and page paths end in a slash.
 */
export function localHref(href: string) {
  if (!href || ["/contact", "/contact/", "#contact", "/#contact"].includes(href)) return "/#contact";
  // Internal page paths get this site's trailing slash: /solutions#goals
  // becomes /solutions/#goals.
  const internal = /^(\/[a-z0-9-]+(?:\/[a-z0-9-]+)*)([?#].*)?$/i.exec(href);
  if (internal) return `${internal[1]}/${internal[2] ?? ""}`;
  return href;
}

export function link(value: unknown): Link | undefined {
  const raw = obj(value);
  const label = str(raw.label);
  return label ? { label, href: localHref(str(raw.href)) } : undefined;
}

export function head(value: unknown): SectionHead {
  const raw = obj(value);
  return {
    eyebrow: str(raw.eyebrow),
    heading: str(raw.heading),
    intro: str(raw.intro),
    ...(str(raw.navLabel) ? { navLabel: str(raw.navLabel) } : {}),
  };
}

export function iconItems(value: unknown): IconItem[] {
  return arr(value)
    .map((item) => {
      const raw = obj(item);
      return { icon: str(raw.icon), title: str(raw.title), description: str(raw.description) };
    })
    .filter((item) => item.title);
}

function weeks(value: unknown): [number, number] | undefined {
  const [from, to] = arr(value);
  return typeof from === "number" && typeof to === "number" && from >= 1 && to >= from
    ? [from, to]
    : undefined;
}

export function toServicePage(value: unknown): ServicePage | null {
  const raw = obj(value);
  const slug = str(raw.slug);
  const name = str(raw.name) || str(raw.title);
  if (!slug || !name) return null;

  const hero = obj(raw.hero);
  const problems = obj(raw.problems);
  const labels = obj(problems.labels);
  const useCases = obj(raw.useCases);
  const architecture = obj(raw.architecture);
  const integrations = obj(raw.integrations);
  const custom = obj(integrations.custom);
  const process = obj(raw.process);
  const engagements = obj(raw.engagements);
  const faq = obj(raw.faq);

  return {
    slug,
    name,
    title: str(raw.title) || name,
    description: str(raw.description),
    hero: {
      ...head(hero),
      primary: link(hero.primary),
      secondary: link(hero.secondary),
      highlights: strs(hero.highlights),
    },
    facts: arr(raw.facts)
      .map((fact) => ({ value: str(obj(fact).value), label: str(obj(fact).label) }))
      .filter((fact) => fact.value),
    problems: {
      ...head(problems),
      labels: { before: str(labels.before) || "Before", after: str(labels.after) || "After" },
      items: arr(problems.items)
        .map((item) => ({ before: str(obj(item).before), after: str(obj(item).after) }))
        .filter((item) => item.before || item.after),
    },
    useCases: {
      ...head(useCases),
      items: arr(useCases.items)
        .map((item) => ({ ...iconItems([item])[0], examples: strs(obj(item).examples) }))
        .filter((item) => item.title),
    },
    features: { ...head(raw.features), items: iconItems(obj(raw.features).items) },
    architecture: {
      ...head(architecture),
      note: optional(architecture.note),
      stages: arr(architecture.stages)
        .map((stage) => ({
          label: str(obj(stage).label),
          title: str(obj(stage).title),
          items: strs(obj(stage).items),
        }))
        .filter((stage) => stage.title),
    },
    integrations: {
      ...head(integrations),
      groups: arr(integrations.groups)
        .map((group) => {
          const g = obj(group);
          return {
            title: str(g.title),
            icon: str(g.icon),
            description: str(g.description),
            items: arr(g.items)
              .map((item) => ({ name: str(obj(item).name), icon: str(obj(item).icon) }))
              .filter((item) => item.name),
          };
        })
        .filter((group) => group.title && group.items.length),
      note: optional(integrations.note),
      custom: str(custom.heading)
        ? { heading: str(custom.heading), description: str(custom.description), link: link(custom.link) }
        : undefined,
    },
    process: {
      ...head(process),
      steps: arr(process.steps)
        .map((step) => {
          const s = obj(step);
          const range = weeks(s.weeks);
          return {
            title: str(s.title),
            icon: str(s.icon),
            timing: str(s.timing),
            ...(range ? { weeks: range } : {}),
            description: str(s.description),
            deliverables: strs(s.deliverables),
          };
        })
        .filter((step) => step.title),
    },
    engagements: {
      ...head(engagements),
      note: optional(engagements.note),
      plans: arr(engagements.plans)
        .map((plan) => {
          const p = obj(plan);
          return {
            name: str(p.name),
            badge: optional(p.badge),
            price: str(p.price),
            timing: str(p.timing),
            description: str(p.description),
            includes: strs(p.includes),
            cta: link(p.cta),
            featured: p.featured === true,
          };
        })
        .filter((plan) => plan.name),
    },
    trust: { ...head(raw.trust), items: iconItems(obj(raw.trust).items) },
    faq: {
      ...head(faq),
      items: arr(faq.items)
        .map((item) => ({ question: str(obj(item).question), answer: str(obj(item).answer) }))
        .filter((item) => item.question && item.answer),
    },
  };
}

/** The other published services in the category that holds `slug`. */
export function toRelatedServices(categories: unknown, slug: string): RelatedService[] {
  for (const category of arr(categories)) {
    const services = arr(obj(category).services).map(obj);
    if (!services.some((service) => str(service.slug) === slug)) continue;
    return services
      .filter((service) => str(service.slug) !== slug && service.pagePublished !== false)
      .map((service) => ({
        slug: str(service.slug),
        title: str(service.title),
        description: str(service.shortDescription),
      }))
      .filter((service) => service.slug && service.title);
  }
  return [];
}

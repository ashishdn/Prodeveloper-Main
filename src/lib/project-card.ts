import technologies from "@/data/technologies.json";
import { plainText } from "@/lib/plain-text";
import type { ProjectResponse } from "@/services/projects";

function readWebsiteField(value: unknown): string | undefined {
  if (typeof value === "string") {
    try {
      const parsed: unknown = JSON.parse(value);
      if (parsed && typeof parsed === "object" && "url" in parsed) {
        const url = (parsed as { url?: unknown }).url;
        if (typeof url === "string") return url;
      }
    } catch {
      // ACF returns a plain URL on the showcase endpoint.
    }
    return /^https?:\/\//i.test(value) ? value : undefined;
  }

  if (value && typeof value === "object" && "url" in value) {
    const url = (value as { url?: unknown }).url;
    if (typeof url === "string") return url;
  }
  return undefined;
}

export function getProjectWebsiteUrl(project: ProjectResponse) {
  return (
    readWebsiteField(project.project_data?.website_link) ??
    readWebsiteField(project.acf?.["website-link"]) ??
    project.link
  );
}

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[‘’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * URL slug of a project's case study page: the WordPress slug when the API
 * sends one, else the last segment of its permalink
 * (https://prodeveloper2.com/p-showcase/<slug>/), else the slugified title.
 */
type SlugSource = Pick<ProjectResponse, "id" | "slug" | "link" | "title">;

export function getProjectSlug(project: SlugSource) {
  const own = project.slug?.trim();
  if (own) return slugify(own);
  try {
    const segment = new URL(project.link).pathname.split("/").filter(Boolean).pop();
    const fromLink = segment ? slugify(decodeURIComponent(segment)) : "";
    if (fromLink) return fromLink;
  } catch {
    // Not an absolute URL: fall back to the title.
  }
  return slugify(plainText(project.title.rendered)) || `project-${project.id}`;
}

/** Path of a project's case study page (/project-showcase/<slug>). */
export function getProjectCaseStudyHref(project: SlugSource) {
  return `/project-showcase/${getProjectSlug(project)}`;
}

/** Same-protocol and protocol-relative image URLs from WordPress as https. */
export function normalizeImageSource(source: string) {
  const trimmed = source.trim();
  if (trimmed.startsWith("//")) return `https:${trimmed}`;
  return trimmed.replace(/^http:\/\//i, "https://");
}

export type ProjectTech = { label: string; logo?: string };

export type ProjectCardContent = {
  name: string;
  kicker: string;
  description: string;
  techs: ProjectTech[];
  features: string[];
  domain?: string;
};

const techLogos = technologies.flat();
const menuIcon = (slug: string) => `/assets/menu/icons/${slug}.webp`;
const logoFor = (label: string) =>
  techLogos.find((item) => item.label.toLowerCase() === label.toLowerCase())?.image;

const wordpress = { label: "WordPress", logo: menuIcon("wordpress-website-development") };
const elementor = { label: "Elementor", logo: logoFor("Elementor") };

// Tags that name a platform, framework or tool. Everything else is a feature or an industry.
const techAliases: Record<string, ProjectTech> = {
  "next.js": { label: "Next.js", logo: logoFor("Next.JS") },
  nextjs: { label: "Next.js", logo: logoFor("Next.JS") },
  react: { label: "React", logo: logoFor("React.JS") },
  "react.js": { label: "React", logo: logoFor("React.JS") },
  "node.js": { label: "Node.js", logo: logoFor("Node.JS") },
  "tailwind css": { label: "Tailwind CSS" },
  tailwind: { label: "Tailwind CSS" },
  aws: { label: "AWS" },
  "azure web app": { label: "Azure" },
  gatsby: { label: "Gatsby" },
  wordpress,
  "wordpress website": wordpress,
  "custom wordpress theme": wordpress,
  elementor,
  "elementor website": elementor,
  bricks: { label: "Bricks Builder" },
  "divi theme": { label: "Divi" },
  "astra theme": { label: "Astra" },
  "genesis framework": { label: "Genesis" },
  "rockbase theme": { label: "Rockbase" },
  shopify: { label: "Shopify", logo: menuIcon("shopify-website-development") },
  webflow: { label: "Webflow", logo: menuIcon("webflow-website-development") },
  wix: { label: "Wix", logo: menuIcon("wix-website-development") },
  squarespace: { label: "Squarespace", logo: menuIcon("squarespace-website-development") },
  framer: { label: "Framer", logo: menuIcon("framer-website-development") },
  hubspot: { label: "HubSpot", logo: menuIcon("hubspot-crm-integration") },
  zoho: { label: "Zoho", logo: menuIcon("zoho-crm-integration") },
  laravel: { label: "Laravel", logo: logoFor("Laravel") },
  woocommerce: { label: "WooCommerce", logo: logoFor("WooCommerce") },
  "gravity forms": { label: "Gravity Forms", logo: logoFor("Gravity Forms") },
  klaviyo: { label: "Klaviyo" },
  convertkit: { label: "ConvertKit" },
  kinsta: { label: "Kinsta" },
  cloudbeds: { label: "Cloudbeds" },
  optinmonster: { label: "OptinMonster" },
  wpforms: { label: "WPForms" },
  perfmatters: { label: "Perfmatters" },
};

// Feature tags worth naming in the generated description, in readable form.
const featurePhrases: Record<string, string> = {
  "lead capture": "lead capture",
  "lead generation": "lead generation",
  "idx integration": "IDX property search",
  booking: "online booking",
  "booking system": "online booking",
  ecommerce: "eCommerce",
  seo: "SEO",
  chatbot: "an AI chatbot",
  "conversational ai": "conversational AI",
  "user management": "user accounts",
  "marketing automation": "marketing automation",
  "maps integration": "interactive maps",
  "property listings": "property listings",
  "house rental": "rental listings",
  "vacation rentals": "rental listings",
  "property rental": "rental listings",
  "custom web app": "a custom web app",
  blog: "a blog",
  portfolio: "a portfolio",
  branding: "custom branding",
  "responsive design": "responsive design",
  reviews: "reviews",
  coaching: "coaching",
  "event management": "event management",
  "affiliate marketing": "affiliate content",
  "b2b training": "B2B training",
  "online education": "online courses",
};

const normalize = (value: string) =>
  value.toLowerCase().replace(/[\u2018\u2019']/g, "").replace(/[^a-z0-9.+]+/g, " ").trim();

function joinList(items: string[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function readDomain(href: string | undefined) {
  if (!href) return undefined;
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

export function getProjectTech(label: string): ProjectTech | undefined {
  const key = label.trim().toLowerCase();
  if (techAliases[key]) return techAliases[key];
  const known = techLogos.find((item) => item.label.toLowerCase() === key);
  return known ? { label: known.label, logo: known.image } : undefined;
}

// Builds the card copy from the title and tags, since projects carry no excerpt.
export function getProjectCardContent(
  rawTitle: string,
  rawTags: string[],
  { href, fallbackKicker }: { href?: string; fallbackKicker: string },
): ProjectCardContent {
  const title = plainText(rawTitle);
  const [name, ...rest] = title.split(/\s+[\u2013\u2014|-]\s+/);
  const subtitle = rest.join(" \u2013 ").trim();
  const nameKey = normalize(name);

  const techs: ProjectTech[] = [];
  const features: string[] = [];
  const phrases: string[] = [];
  const others: string[] = [];

  for (const rawTag of rawTags) {
    const tag = plainText(rawTag);
    const key = normalize(tag);
    if (!key || key === nameKey) continue;

    const tech = getProjectTech(tag);
    if (tech) {
      if (!techs.some((item) => item.label === tech.label)) techs.push(tech);
      continue;
    }

    features.push(tag);
    const phrase = featurePhrases[tag.toLowerCase()];
    if (phrase) {
      if (!phrases.includes(phrase)) phrases.push(phrase);
    } else {
      others.push(tag);
    }
  }

  const featureText = phrases.length ? joinList(phrases.slice(0, 3)) : "";
  let description: string;
  if (techs.length) {
    const stack = joinList(techs.slice(0, 3).map((tech) => tech.label));
    description = featureText
      ? `Built with ${stack}, featuring ${featureText}.`
      : `Built with ${stack} for a fast, responsive experience on every device.`;
  } else {
    description = featureText
      ? `A custom-built, fully responsive website featuring ${featureText}.`
      : "A custom-built, fully responsive website designed for speed and conversions.";
  }

  return {
    name: name.trim() || title,
    kicker: subtitle || others[0] || fallbackKicker,
    description,
    techs,
    features,
    domain: readDomain(href),
  };
}

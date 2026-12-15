import type { CaseStudyContent } from "@/data/case-studies";
import { plainText } from "@/lib/plain-text";
import {
  getProjectCardContent,
  getProjectCaseStudyHref,
  getProjectTech,
  getProjectSlug,
  getProjectWebsiteUrl,
  normalizeImageSource,
  type ProjectTech,
} from "@/lib/project-card";
import type { ProjectCaseStudyData, ProjectResponse } from "@/services/projects";
import type { CaseIconName } from "./icons";
import { logoFor } from "./logos";
import { platformNote, techNote, themeNote, type StackNote } from "./stack-notes";
import { groupTools, toolGroupOf, type ToolGroup } from "./tools";

/*
 * Turns a WordPress project into what the case study page shows. Everything
 * here comes from the project's own data (title, tags, taxonomy terms, live
 * link, screenshot): no client results, metrics or quotes are made up. The
 * feature notes below only explain what a feature is, not how it performed.
 */

export type CaseStudyImage = { src: string; width: number; height: number };

export type Deliverable = { title: string; text?: string; icon: CaseIconName };

export type CaseStudyFaq = { id: string; question: string; answer: string };

/** One hero slide: a screenshot, and which part of a full-page capture to show (null: the image's centre). */
export type CaseStudySlide = CaseStudyImage & { alt: string; position: number | null };

/** A named thing with its logo, else an icon: a platform, technology, plugin or feature. */
export type FactItem = { label: string; logo?: string; icon: CaseIconName };

/** One step of how the project was delivered, from requirements to launch. */
export type ProcessStep = { title: string; text: string; icon: CaseIconName };

/** One layer of the tech stack, with what it is and why it fits (see stack-notes.ts). */
export type StackItem = FactItem & { id: string; layer: string; note?: StackNote };

export type CaseStudyModel = {
  slug: string;
  name: string;
  /** The part of the title after the dash, e.g. "Luxury Villas & House Rentals". */
  subtitle?: string;
  /** Small label above the title: industries, else the card kicker. */
  eyebrow: string;
  description: string;
  /** A short paragraph on the project, written from its own data only. */
  summary: string;
  liveUrl?: string;
  domain?: string;
  techs: ProjectTech[];
  industries: string[];
  features: string[];
  deliverables: Deliverable[];
  /** Hosting / platform names, e.g. "WordPress", "Next JS" (WordPress platform_list). */
  platforms: string[];
  /** Project size labels, e.g. "Enterprise", "Medium" (WordPress size_list). */
  sizes: string[];
  /** Theme or front-end framework, e.g. "Divi (Parent Theme)" (WordPress theme_list). */
  themes: string[];
  /** Every plugin and integration on the site, and the same names grouped by purpose. */
  tools: string[];
  toolGroups: ToolGroup[];
  /** True when the project lists a platform, theme or technology: the page shows #stack. */
  hasStack: boolean;
  /** Questions answered from the data above only. */
  faq: CaseStudyFaq[];
  image: CaseStudyImage | null;
  /** Hero slideshow: parts of the homepage screenshot, then any extra screenshots. */
  slides: CaseStudySlide[];
  /** A redesign of an existing site (WordPress data, or `redesign` in case-studies.ts). */
  redesign: boolean;
  /** The old site, for a before / after comparison (case-studies.ts `before`). */
  before: CaseStudyImage | null;
  /** Platforms with their logo and a one or two line explanation. */
  platformItems: (FactItem & { summary?: string })[];
  /** Everything the site is built with beyond the platform: technologies, theme, plugins. */
  builtWith: FactItem[];
  /** Features with an icon each. */
  featureItems: FactItem[];
  /** Twelve workflow steps, first conversation to handover. */
  process: ProcessStep[];
  /** Platform, theme / builder and technologies, in that order, with notes. */
  stackItems: StackItem[];
};

export type NeighbourModel = {
  href: string;
  name: string;
  kicker: string;
  platforms: string[];
  image: CaseStudyImage | null;
};

const FALLBACK_KICKER = "Client project";

// What each kind of feature is, matched on the feature's name (first match wins).
const featureNotes: { match: RegExp; icon: CaseIconName; text: string }[] = [
  { match: /a\/b|split test/i, icon: "split", text: "Page variants set up so changes can be tested against each other." },
  { match: /call tracking/i, icon: "phone", text: "Phone enquiries traced back to the pages and campaigns behind them." },
  { match: /crm/i, icon: "workflow", text: "Website enquiries connected to the CRM for follow-up." },
  { match: /analytics|tracking|advertising/i, icon: "chart", text: "Visitor and conversion tracking wired into the site." },
  { match: /affiliate/i, icon: "link", text: "Partner and affiliate links managed across the content." },
  { match: /personali[sz]/i, icon: "user", text: "Content that adapts to what each visitor is looking for." },
  { match: /idx/i, icon: "home", text: "MLS property listings that visitors can search and browse on the site." },
  { match: /rental/i, icon: "key", text: "Rental properties that guests can browse, compare and enquire about." },
  { match: /luxury.*showcase|showcase.*propert/i, icon: "layout", text: "Showcase pages that present high-end properties in detail." },
  { match: /propert|listing/i, icon: "home", text: "Property pages with photos, key details and enquiry points." },
  { match: /e-?commerce|woocommerce|shop/i, icon: "cart", text: "Products, cart and checkout for selling online." },
  { match: /booking|appointment|scheduling/i, icon: "calendar", text: "Online booking, so visitors can reserve without leaving the site." },
  { match: /automation/i, icon: "zap", text: "Automated follow-ups triggered by what visitors do on the site." },
  { match: /review/i, icon: "star", text: "Customer reviews shown where they help visitors decide." },
  { match: /chat ?bot|conversational|\bai\b/i, icon: "sparkles", text: "An AI assistant that answers visitor questions on the site." },
  { match: /chat/i, icon: "chat", text: "Real-time chat so visitors can ask questions on the spot." },
  { match: /performance|speed/i, icon: "gauge", text: "Tuned for fast loading and smooth browsing." },
  { match: /\bseo\b/i, icon: "search", text: "Search-friendly structure, metadata and clean markup." },
  { match: /search|filter/i, icon: "search", text: "Search and filters that help visitors find the right content." },
  { match: /\bmaps?\b/i, icon: "map", text: "Interactive maps that show locations at a glance." },
  { match: /security|protect/i, icon: "shield", text: "Hardening and protection for the site and its data." },
  { match: /lead|capture/i, icon: "target", text: "Calls to action and forms placed to turn visitors into enquiries." },
  { match: /email|newsletter/i, icon: "mail", text: "Sign-up forms that grow the email list." },
  { match: /form|contact/i, icon: "form", text: "Contact and enquiry forms for getting in touch." },
  { match: /course|coach|education|training/i, icon: "cap", text: "Course and coaching content presented for learners." },
  { match: /video/i, icon: "video", text: "Video content presented across the site." },
  { match: /galler|photo/i, icon: "image", text: "Image galleries that show the work in detail." },
  { match: /blog|content/i, icon: "file", text: "Articles and pages managed from the CMS." },
  { match: /social/i, icon: "share", text: "Social media feeds brought into the site." },
  { match: /flow builder|no-code/i, icon: "workflow", text: "Visual, no-code flows for building automations." },
  { match: /case stud|portfolio|showcase/i, icon: "layout", text: "Showcase pages that present work and services in detail." },
  { match: /user|account|member/i, icon: "user", text: "Registration, login and member areas." },
  { match: /brand/i, icon: "sparkles", text: "A consistent visual identity across every page." },
  { match: /responsive/i, icon: "layout", text: "Layouts that adapt to desktop, tablet and mobile." },
  { match: /web app/i, icon: "code", text: "Custom functionality beyond a standard website." },
];

/** A title inside a sentence: "Email, CRM & partners" becomes "email, CRM & partners" (acronyms kept). */
const inSentence = (title: string) => title.replace(/\b([A-Z])(?=[a-z])/g, (letter) => letter.toLowerCase());

function joinList(items: string[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Decoded, de-duplicated names from one of the project's ACF lists. */
function names(list: string[] | undefined) {
  return [...new Set((list ?? []).map((item) => plainText(item)).filter(Boolean))];
}

/** "Built on WordPress with Divi (Parent Theme)", else the tech tags. */
function stackLine(platforms: string[], themes: string[], techs: string[]) {
  if (platforms.length) {
    return `built on ${joinList(platforms)}${themes.length ? ` with ${joinList(themes)}` : ""}`;
  }
  return techs.length ? `built with ${joinList(techs)}` : "";
}

type Facts = {
  name: string;
  industries: string[];
  stack: string;
  techs: string[];
  features: string[];
  tools: string[];
  toolGroups: ToolGroup[];
  sizes: string[];
  domain?: string;
};

/** One paragraph from the project data: industry, platform, features, tools, launch. */
function summarize({ name, industries, stack, features, tools, domain }: Facts) {
  const sentences = [
    industries.length
      ? `${name} is a ${joinList(industries)} website${stack ? `, ${stack}` : ""}.`
      : `${name} is a client website${stack ? `, ${stack}` : ""}.`,
  ];
  if (features.length) sentences.push(`The build covers ${joinList(features)}.`);
  if (tools.length > 2) sentences.push(`It runs ${tools.length} plugins and integrations, including ${joinList(tools.slice(0, 3))}.`);
  else if (tools.length) sentences.push(`It also uses ${joinList(tools)}.`);
  if (domain) sentences.push(`The finished site is live at ${domain}.`);
  return sentences.join(" ");
}

/** Questions a visitor might ask, each answered only from the project's own data. */
function faqFor({ name, industries, stack, techs, features, tools, toolGroups, sizes, domain }: Facts): CaseStudyFaq[] {
  const faq: Omit<CaseStudyFaq, "id">[] = [];
  if (stack) {
    // Tech tags already named as a platform or theme ("Next.js" vs "Next JS") are not repeated.
    const key = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");
    const named = stack.toLowerCase().replace(/[^a-z0-9]/g, "");
    const more = stack.startsWith("built with") ? [] : techs.filter((tech) => !named.includes(key(tech)));
    const extra = more.length ? ` The stack also includes ${joinList(more)}.` : "";
    faq.push({ question: `What is ${name} built with?`, answer: `${name} is ${stack}.${extra}` });
  }
  if (features.length) {
    faq.push({
      question: `What features does the ${name} website include?`,
      answer: `The build covers ${joinList(features)}.`,
    });
  }
  if (tools.length) {
    faq.push({
      question: "Which plugins and integrations does the site use?",
      answer: `${tools.length === 1 ? "One tool" : `${tools.length} tools`} in total. ${toolGroups
        .map((group) => `${group.title}: ${joinList(group.tools)}.`)
        .join(" ")}`,
    });
  }
  if (sizes.length) {
    const scope = [
      features.length ? `${features.length} feature ${features.length === 1 ? "area" : "areas"}` : "",
      tools.length ? `${tools.length} ${tools.length === 1 ? "plugin or integration" : "plugins and integrations"}` : "",
    ].filter(Boolean);
    faq.push({
      question: "How big was the project?",
      answer: `It is listed as a ${sizes.join(" / ")} project${scope.length ? `, covering ${joinList(scope)}` : ""}.`,
    });
  }
  if (domain) {
    faq.push({ question: `Is the ${name} website live?`, answer: `Yes. The finished site is live at ${domain}.` });
  }
  faq.push({
    question: "Can you build a similar website for my business?",
    answer: `Yes. If you need a${industries.length ? ` ${joinList(industries)}` : ""} website with features like these, get in touch and I will go through your requirements with you.`,
  });
  return faq.map((item, index) => ({ id: `project-faq-${index + 1}`, ...item }));
}

const alnum = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

/** A name with its logo when one is known: "Next JS" is looked up as "Next.js", "Gatsby (React)" as "Gatsby". */
function techFor(name: string): ProjectTech {
  const bare = name.replace(/\s*\([^)]*\)$/, "");
  const tech = getProjectTech(name) ??
    getProjectTech(name.replace(/\s+js$/i, ".js")) ??
    getProjectTech(bare) ?? { label: name };
  return tech.logo ? tech : { ...tech, logo: logoFor(name) ?? logoFor(tech.label) };
}

// WordPress size_list values as words for a sentence.
const sizeWords: Record<string, string> = {
  onepage: "one-page",
  small: "small",
  medium: "medium-sized",
  large: "large",
  enterprise: "enterprise-scale",
};

type FlowFacts = {
  name: string;
  industries: string[];
  platforms: string[];
  themes: string[];
  techs: string[];
  features: string[];
  tools: string[];
  toolGroups: ToolGroup[];
  sizes: string[];
  domain?: string;
  redesign: boolean;
};

const listUpTo = (items: string[], max: number) =>
  items.length > max ? `${items.slice(0, max).join(", ")} and more` : joinList(items);

/*
 * The twelve steps of the workflow, A to Z: from the first conversation to
 * the handover. The steps are the usual way a project runs; the details in
 * each (industry, size, platform, features, tools, domain) come from the
 * project's own data.
 */
function processFor(facts: FlowFacts): ProcessStep[] {
  const { name, industries, platforms, themes, techs, features, tools, toolGroups, sizes, domain, redesign } = facts;
  const platform = joinList(platforms.slice(0, 2));
  const size = sizes.length ? (sizeWords[alnum(sizes[sizes.length - 1])] ?? sizes[sizes.length - 1].toLowerCase()) : "";
  const top = joinList(features.slice(0, 3));
  const techText = techs.length ? listUpTo(techs, 3) : "";

  let build = "Built the pages, templates and content structure.";
  if (platform) build = `Built the site on ${platform}${themes.length ? ` with ${themes[0]}` : ""}${techText ? `, using ${techText}` : ""}.`;
  else if (techText) build = `Built the site with ${techText}.`;

  return [
    {
      title: "Enquiry & discovery",
      icon: "chat",
      text: redesign
        ? `The project started with a conversation about the existing ${name} website: what worked, what did not and what the new version had to achieve.`
        : `The project started with a conversation about ${name}${industries.length ? `, a ${joinList(industries.slice(0, 2))} business` : ""}: its audience and what the website had to achieve.`,
    },
    redesign
      ? {
          title: "Audit & requirements",
          icon: "flag",
          text: `Reviewed the existing site and listed what the new version needed${features.length ? `, from ${top}` : ""}.`,
        }
      : {
          title: "Requirements",
          icon: "flag",
          text: `Turned the goals into a clear list of requirements${features.length ? `: ${top}` : ", from pages to content"}.`,
        },
    {
      title: "Proposal & plan",
      icon: "file",
      text: `Agreed the scope, timeline and milestones${size ? ` for a ${size} build` : ""}, so every stage had a clear goal and deadline.`,
    },
    {
      title: "Sitemap & wireframes",
      icon: "grid",
      text: "Mapped the sitemap, page structure and user journeys, and sketched wireframes for the key pages.",
    },
    {
      title: "UI/UX design",
      icon: "layout",
      text: "Designed the layouts and visual style for every key page, with versions for desktop, tablet and mobile.",
    },
    { title: "Development", icon: "code", text: build },
    {
      title: "Features",
      icon: "sparkles",
      text: features.length
        ? `Implemented ${features.length} ${features.length === 1 ? "feature" : "features"}: ${listUpTo(features, 4)}.`
        : "Implemented the custom functionality the site needed.",
    },
    tools.length
      ? {
          title: "Integrations",
          icon: "workflow",
          text: `Set up ${tools.length} ${tools.length === 1 ? "plugin or integration" : "plugins and integrations"} for ${joinList(toolGroups.slice(0, 3).map((group) => inSentence(group.title)))}.`,
        }
      : {
          title: "Responsive build",
          icon: "layout",
          text: "Made every page work smoothly on desktop, tablet and mobile, with clean, accessible markup.",
        },
    {
      title: "Content & SEO",
      icon: "search",
      text: "Added the content and images, and set up page titles, meta descriptions and clean URLs for search engines.",
    },
    {
      title: "Testing & QA",
      icon: "check",
      text: "Tested pages, forms and features across browsers and devices, and tuned loading speed before launch.",
    },
    {
      title: "Launch",
      icon: "rocket",
      text: `Took the site live${domain ? ` at ${domain}` : ""}, with the domain, hosting and final checks in place.`,
    },
    {
      title: "Handover & support",
      icon: "user",
      text: "Handed the site over with guidance for the team, and stayed available for support after launch.",
    },
  ];
}

/** The homepage capture as up to three slides (top, middle, bottom), then the extra screenshots. */
function slidesFor(name: string, image: CaseStudyImage | null, gallery: string[]): CaseStudySlide[] {
  const slides: CaseStudySlide[] = [];
  if (image) {
    slides.push({ ...image, position: 0, alt: `Homepage of the ${name} website` });
    // Only a full-page capture (much taller than wide) has a middle and an end worth showing.
    if (image.height / image.width > 1.4) {
      slides.push(
        { ...image, position: 50, alt: `Sections further down the ${name} homepage` },
        { ...image, position: 100, alt: `The lower sections of the ${name} homepage` },
      );
    }
  }
  gallery.forEach((src, index) => {
    slides.push({ src: normalizeImageSource(src), width: 1600, height: 1000, position: null, alt: `${name}, screen ${index + 1}` });
  });
  return slides;
}

export function getProjectImage(project: ProjectResponse): CaseStudyImage | null {
  const media = project._embedded?.["wp:featuredmedia"]?.[0];
  const source = project.project_data?.featured_image || media?.source_url;
  if (!source?.trim()) return null;
  return {
    src: normalizeImageSource(source),
    width: media?.media_details?.width || 890,
    height: media?.media_details?.height || 2560,
  };
}

function cardFor(project: ProjectResponse) {
  const website = getProjectWebsiteUrl(project);
  // getProjectWebsiteUrl falls back to the WordPress permalink: not a live site.
  const liveUrl = website && website !== project.link && /^https?:\/\//i.test(website) ? website : undefined;
  const card = getProjectCardContent(project.title.rendered, project.tag_list ?? [], {
    href: liveUrl,
    fallbackKicker: FALLBACK_KICKER,
  });
  return { card, liveUrl };
}

// Terms filed as industries that describe the job, not the client's sector.
const NOT_AN_INDUSTRY = /redesign|^built with/i;

export function buildCaseStudy(data: ProjectCaseStudyData, story?: CaseStudyContent): CaseStudyModel {
  const { project, functionalities } = data;
  const industries = data.industries.filter((term) => !NOT_AN_INDUSTRY.test(term));
  const redesign =
    story?.redesign ?? [...data.industries, ...(project.tag_list ?? [])].some((term) => /redesign/i.test(plainText(term)));
  const { card, liveUrl } = cardFor(project);
  const subtitle = plainText(project.title.rendered)
    .split(/\s+[–—|-]\s+/)
    .slice(1)
    .join(" – ")
    .trim();

  // Prefer the WordPress functionality terms; projects without them fall back
  // to the feature-like tags (only those we can describe).
  const featureNames = functionalities.length
    ? functionalities
    : card.features.filter((feature) => featureNotes.some((note) => note.match.test(feature)));

  const platforms = names(project.platform_list);
  const sizes = names(project.size_list);
  const themes = names(project.theme_list);
  const tools = names(project.plugin_list);
  const toolGroups = groupTools(tools);
  const techLabels = card.techs.map((tech) => tech.label);
  const stack = stackLine(platforms, themes, techLabels);

  const deliverables: Deliverable[] = [];
  if (stack) {
    deliverables.push({
      title: "Platform & build",
      text: `${stack.charAt(0).toUpperCase()}${stack.slice(1)}.`,
      icon: "code",
    });
  }
  // One card per kind of feature: "Booking" and "Booking System" (same note)
  // become a single card under the first name.
  const seen = new Set<string>();
  for (const feature of featureNames) {
    const note = featureNotes.find((item) => item.match.test(feature));
    const key = note?.text ?? feature.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    deliverables.push({ title: feature, text: note?.text, icon: note?.icon ?? "sparkles" });
  }
  if (tools.length) {
    deliverables.push({
      title: "Plugins & integrations",
      text: `${tools.length} ${tools.length === 1 ? "tool" : "tools"} set up, from ${joinList(toolGroups.slice(0, 3).map((group) => inSentence(group.title)))}.`,
      icon: "workflow",
    });
  }
  if (liveUrl && card.domain) {
    deliverables.push({ title: "Launch & go-live", text: `Deployed and live at ${card.domain}.`, icon: "rocket" });
  }

  const features = [...new Set(featureNames)];
  const image = getProjectImage(project);
  const before = story?.before?.trim();

  // Platforms with logo and explanation; then everything else the site is built with, each name once.
  const platformItems = platforms.map((name) => {
    const tech = techFor(name);
    return { label: tech.label, logo: tech.logo, icon: "globe" as const, summary: platformNote(name)?.summary };
  });
  const named = new Set(platforms.flatMap((name) => [alnum(name), alnum(techFor(name).label)]));
  const isNew = (label: string) => {
    const k = alnum(label);
    // "Bricks Builder" and the "Bricks" theme are one thing.
    if (!k || [...named].some((other) => k === other || k.startsWith(other) || other.startsWith(k))) return false;
    named.add(k);
    return true;
  };
  const stackItems: StackItem[] = platforms.map((name, index) => ({
    ...platformItems[index],
    id: `platform-${alnum(name)}`,
    layer: "Platform",
    note: platformNote(name),
  }));
  const builtWith: FactItem[] = [];
  const ownTechs: string[] = [];
  for (const tech of card.techs) {
    if (!isNew(tech.label)) continue;
    ownTechs.push(tech.label);
    const note = techNote(tech.label);
    const logo = tech.logo ?? logoFor(tech.label);
    builtWith.push({ label: tech.label, logo, icon: "code" });
    stackItems.push({ label: tech.label, logo, icon: "code", id: `tech-${alnum(tech.label)}`, layer: note?.role ?? "Technology", note });
  }
  let themeAt = platforms.length;
  for (const theme of themes) {
    if (!isNew(theme)) continue;
    const tech = techFor(theme);
    const note = themeNote(theme);
    builtWith.push({ label: theme, logo: tech.logo, icon: "layout" });
    // Themes sit right under the platform in the stack.
    stackItems.splice(themeAt++, 0, {
      label: theme,
      logo: tech.logo,
      icon: "layout",
      id: `theme-${alnum(theme)}`,
      layer: note?.role ?? "Theme",
      note,
    });
  }
  for (const tool of tools) {
    if (isNew(tool)) builtWith.push({ label: tool, logo: techFor(tool).logo, icon: toolGroupOf(tool).icon });
  }

  const facts: Facts = {
    name: card.name,
    industries,
    stack,
    techs: techLabels,
    features,
    tools,
    toolGroups,
    sizes,
    domain: liveUrl ? card.domain : undefined,
  };

  return {
    slug: getProjectSlug(project),
    name: card.name,
    subtitle: subtitle || undefined,
    eyebrow: industries.length ? industries.slice(0, 2).join(" · ") : card.kicker,
    description: card.description,
    summary: summarize(facts),
    liveUrl,
    domain: card.domain,
    techs: card.techs,
    industries,
    features,
    deliverables,
    platforms,
    sizes,
    themes,
    tools,
    toolGroups,
    hasStack: stackItems.length > 0,
    faq: faqFor(facts),
    image,
    slides: slidesFor(card.name, image, (story?.gallery ?? []).filter((src) => src.trim())),
    redesign,
    before: before ? { src: normalizeImageSource(before), width: 1600, height: 1000 } : null,
    platformItems,
    builtWith,
    featureItems: features.map((feature) => ({
      label: feature,
      icon: featureNotes.find((note) => note.match.test(feature))?.icon ?? "check",
    })),
    process: processFor({
      name: card.name,
      industries,
      platforms: platformItems.map((item) => item.label),
      themes,
      techs: ownTechs,
      features,
      tools,
      toolGroups,
      sizes,
      domain: liveUrl ? card.domain : undefined,
      redesign,
    }),
    stackItems,
  };
}

export function buildNeighbour(project: ProjectResponse): NeighbourModel {
  const { card } = cardFor(project);
  return {
    href: getProjectCaseStudyHref(project),
    name: card.name,
    kicker: card.kicker,
    platforms: names(project.platform_list).slice(0, 2),
    image: getProjectImage(project),
  };
}

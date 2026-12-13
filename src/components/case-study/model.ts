import { plainText } from "@/lib/plain-text";
import {
  getProjectCardContent,
  getProjectCaseStudyHref,
  getProjectSlug,
  getProjectWebsiteUrl,
  normalizeImageSource,
  type ProjectTech,
} from "@/lib/project-card";
import type { ProjectCaseStudyData, ProjectResponse } from "@/services/projects";
import type { CaseIconName } from "./icons";

/*
 * Turns a WordPress project into what the case study page shows. Everything
 * here comes from the project's own data (title, tags, taxonomy terms, live
 * link, screenshot): no client results, metrics or quotes are made up. The
 * feature notes below only explain what a feature is, not how it performed.
 */

export type CaseStudyImage = { src: string; width: number; height: number };

export type Deliverable = { title: string; text?: string; icon: CaseIconName };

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
  image: CaseStudyImage | null;
};

export type NeighbourModel = {
  href: string;
  name: string;
  kicker: string;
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

function joinList(items: string[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** One paragraph from the project data: industry, platform, features, launch. */
function summarize(name: string, industries: string[], techs: string[], features: string[], domain?: string) {
  const sentences = [
    industries.length
      ? `${name} is a ${joinList(industries)} website.`
      : `${name} is a client website.`,
  ];
  if (techs.length) sentences.push(`It runs on ${joinList(techs)}.`);
  if (features.length) sentences.push(`The build covers ${joinList(features)}.`);
  if (domain) sentences.push(`The finished site is live at ${domain}.`);
  return sentences.join(" ");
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

export function buildCaseStudy(data: ProjectCaseStudyData): CaseStudyModel {
  const { project, industries, functionalities } = data;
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

  const deliverables: Deliverable[] = [];
  if (card.techs.length) {
    deliverables.push({
      title: "Platform & build",
      text: `Developed with ${joinList(card.techs.map((tech) => tech.label))}.`,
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
  if (liveUrl && card.domain) {
    deliverables.push({ title: "Launch & go-live", text: `Deployed and live at ${card.domain}.`, icon: "rocket" });
  }

  return {
    slug: getProjectSlug(project),
    name: card.name,
    subtitle: subtitle || undefined,
    eyebrow: industries.length ? industries.slice(0, 2).join(" · ") : card.kicker,
    description: card.description,
    summary: summarize(card.name, industries, card.techs.map((tech) => tech.label), [...new Set(featureNames)], liveUrl ? card.domain : undefined),
    liveUrl,
    domain: card.domain,
    techs: card.techs,
    industries,
    features: [...new Set(featureNames)],
    deliverables,
    image: getProjectImage(project),
  };
}

export function buildNeighbour(project: ProjectResponse): NeighbourModel {
  const { card } = cardFor(project);
  return {
    href: getProjectCaseStudyHref(project),
    name: card.name,
    kicker: card.kicker,
    image: getProjectImage(project),
  };
}

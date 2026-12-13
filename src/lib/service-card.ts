import { plainText } from "@/lib/plain-text";
import type { ServiceResponse } from "@/services/services";

export type ServiceCardData = {
  title: string;
  href: string;
  description: string;
  image?: string;
  /** The full description (up to 60 words). */
  summary?: string;
  /** The CMS trust indicators as label + text ("Build" / "WordPress Development"). */
  pillars?: { label: string; text: string }[];
  /** The CMS process steps with their short explanations (up to 32 words). */
  process?: { title: string; text: string }[];
};

// The CMS writes the indicator labels in capitals ("UI/UX & THEME DESIGN");
// cards show them in title case, with brand names and acronyms kept right.
const KEEP: Record<string, string> = {
  "UI/UX": "UI/UX", UI: "UI", UX: "UX", SEO: "SEO", API: "API", APIS: "APIs",
  CMS: "CMS", CRM: "CRM", AI: "AI", CDN: "CDN", WORDPRESS: "WordPress",
  OPENCART: "OpenCart", PRESTASHOP: "PrestaShop", BIGCOMMERCE: "BigCommerce",
  GODADDY: "GoDaddy", HUBSPOT: "HubSpot", "NEXT.JS": "Next.js",
};
export const titleCase = (text: string) =>
  text
    .split(/\s+/)
    .map((word) => {
      const upper = word.toUpperCase();
      if (KEEP[upper]) return KEEP[upper];
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");

const clip = (words: string[], max: number) =>
  `${words.slice(0, max).join(" ")}${words.length > max ? "..." : ""}`;

export function toServiceCard(service: ServiceResponse): ServiceCardData {
  const words = plainText(
    service.service_data?.description || service.content.rendered,
  ).split(/\s+/).filter(Boolean);

  const pillars = (service.service_data?.trust_indicators ?? [])
    .map((item) => ({
      label: titleCase(plainText(item.heading ?? "").trim()),
      text: titleCase(plainText(item.sub_heading ?? "").trim()),
    }))
    .filter((item) => item.label && item.text)
    .slice(0, 4);

  const seen = new Set<string>();
  const process = (service.service_data?.process_steps ?? [])
    .map((step) => ({
      title: plainText(step.title ?? "").trim(),
      text: clip(plainText(step.text ?? "").split(/\s+/).filter(Boolean), 32),
    }))
    .filter((step) => {
      if (!step.title || seen.has(step.title)) return false;
      seen.add(step.title);
      return true;
    })
    .slice(0, 6);

  return {
    title: plainText(service.title.rendered),
    // The WordPress service pages are gone: cards lead to the services overview.
    href: "/services/",
    description: clip(words, 15),
    image: service.service_data?.image || undefined,
    ...(words.length ? { summary: clip(words, 60) } : {}),
    ...(pillars.length ? { pillars } : {}),
    ...(process.length ? { process } : {}),
  };
}

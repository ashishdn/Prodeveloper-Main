import { plainText } from "@/lib/plain-text";
import type { ServiceResponse } from "@/services/services";

export type ServiceCardData = {
  title: string;
  href: string;
  description: string;
  image?: string;
  /** What the service covers: the CMS "trust indicators", in title case. */
  highlights?: string[];
  /** The CMS process step titles, in order. */
  steps?: string[];
};

// The CMS writes the indicator labels in capitals ("UI/UX & THEME DESIGN");
// cards show them in title case, with brand names and acronyms kept right.
const KEEP: Record<string, string> = {
  "UI/UX": "UI/UX", UI: "UI", UX: "UX", SEO: "SEO", API: "API", APIS: "APIs",
  CMS: "CMS", CRM: "CRM", AI: "AI", CDN: "CDN", WORDPRESS: "WordPress",
  OPENCART: "OpenCart", PRESTASHOP: "PrestaShop", BIGCOMMERCE: "BigCommerce",
  GODADDY: "GoDaddy", HUBSPOT: "HubSpot", "NEXT.JS": "Next.js",
};
const titleCase = (text: string) =>
  text
    .split(/\s+/)
    .map((word) => {
      const upper = word.toUpperCase();
      if (KEEP[upper]) return KEEP[upper];
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");

const unique = (items: string[]) =>
  items.filter((item, index) => item && items.indexOf(item) === index);

export function isFullStackService(service: Pick<ServiceCardData, "href">) {
  return service.href.includes("full-stack");
}

export function toServiceCard(service: ServiceResponse): ServiceCardData {
  const description = plainText(
    service.service_data?.description || service.content.rendered,
  );
  const words = description.split(/\s+/);
  const highlights = unique(
    (service.service_data?.trust_indicators ?? []).map((item) =>
      titleCase(plainText(item.sub_heading ?? "").trim()),
    ),
  ).slice(0, 4);
  const steps = unique(
    (service.service_data?.process_steps ?? []).map((step) =>
      plainText(step.title ?? "").trim(),
    ),
  ).slice(0, 6);

  return {
    title: plainText(service.title.rendered),
    href: `/services/${service.slug}/`,
    description: `${words.slice(0, 15).join(" ")}${words.length > 15 ? "..." : ""}`,
    image: service.service_data?.image || undefined,
    ...(highlights.length ? { highlights } : {}),
    ...(steps.length ? { steps } : {}),
  };
}

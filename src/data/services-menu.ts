// Fallback content for the Services mega menu in the site header. The live
// menu comes from the Exprovia API (service-categories/menu, see
// src/lib/exprovia-api.ts); these groups show only when the API is down.
// Every link points at an existing /services/<slug> page. Edit the groups,
// promo card or help bar here; the header picks the changes up automatically.

export type ServicesMenuIcon =
  | "globe"
  | "layers"
  | "cart"
  | "plug"
  | "code"
  | "shield";

export type ServicesMenuLink = {
  label: string;
  href: string;
  /** The service's old page slug (fallback list only, see tech-stack.ts). */
  slug?: string;
};

export type ServicesMenuGroup = {
  title: string;
  /** A ServicesMenuIcon, or an Exprovia API icon name ("LuBot"). */
  icon: ServicesMenuIcon | (string & {});
  /** Optional page for the group heading ("/solutions/#industries"). */
  href?: string;
  links: ServicesMenuLink[];
};

// Text-only links keep the panel short; the group icon carries the visual cue.
// Only the Exprovia API services have pages now, so this fallback list (shown
// while the API menu is unavailable) leads to the services overview.
const service = (label: string, slug: string): ServicesMenuLink => ({
  label,
  href: "/services/",
  slug,
});

export const servicesMenuGroups: ServicesMenuGroup[] = [
  {
    title: "Website Development",
    icon: "globe",
    links: [
      service("WordPress Development", "wordpress-website-development"),
      service("Webflow Development", "webflow-website-development"),
      service("Framer Development", "framer-website-development"),
    ],
  },
  {
    title: "Website Builders",
    icon: "layers",
    links: [
      service("Wix Development", "wix-website-development"),
      service("Squarespace Development", "squarespace-website-development"),
      service("Hostinger Website Builder", "hostinger-website-builder-development"),
      service("Bluehost Website Builder", "bluehost-website-builder-development"),
      service("GoDaddy Website Builder", "godaddy-website-builder-development"),
    ],
  },
  {
    title: "eCommerce Development",
    icon: "cart",
    links: [
      service("Shopify Development", "shopify-website-development"),
      service("BigCommerce Development", "bigcommerce-website-development"),
      service("PrestaShop Development", "prestashop-website-development"),
      service("OpenCart Development", "opencart-website-development"),
    ],
  },
  {
    title: "Integrations & Automation",
    icon: "plug",
    links: [
      service("API Integration & Automation", "api-integration-automation"),
      service("AI Workflow Automation", "ai-integration-workflow-automation"),
      service("HubSpot CRM Integration", "hubspot-crm-integration"),
      service("Zoho CRM Integration", "zoho-crm-integration"),
    ],
  },
  {
    title: "Custom Development",
    icon: "code",
    links: [
      service("Next.js Web Applications", "full-stack-web-application-development-next-js"),
      service("Headless CMS (Contentful)", "contentful-cms-development"),
      service("WordPress Customization", "wordpress-customization-enhancement"),
    ],
  },
  {
    title: "Performance & Care",
    icon: "shield",
    links: [
      service("Speed Optimization", "website-speed-optimization"),
      service("Security & Protection", "website-security-protection"),
      service("Maintenance & Support", "website-maintenance-technical-support"),
    ],
  },
];

export const servicesMenuPromo = {
  badge: "My work",
  title: "Selected Work",
  description:
    "Browse live websites I've designed and built for clients across industries.",
  cta: "Explore projects",
  href: "/work/",
};

export const servicesMenuAll = {
  label: "All services",
  href: "/services/",
};

export const servicesMenuHelp = {
  text: "Not sure which service fits? The FAQ answers the most common project questions.",
  cta: "Read the FAQ",
  href: "/faq/",
};

// ---------- Shared shape for the header's mega menus ----------

export type MegaMenuKey = "services" | "solutions";

export type MegaMenu = {
  key: MegaMenuKey;
  /** Used in labels such as "Show services menu". */
  name: string;
  groups: ServicesMenuGroup[];
  promo: typeof servicesMenuPromo;
  all: typeof servicesMenuAll;
  help: typeof servicesMenuHelp;
};

export const servicesMenu: MegaMenu = {
  key: "services",
  name: "services",
  groups: servicesMenuGroups,
  promo: servicesMenuPromo,
  all: servicesMenuAll,
  help: servicesMenuHelp,
};

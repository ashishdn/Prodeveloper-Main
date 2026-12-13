// Tools shown in the home page "Tech stack" section, grouped by category.
//
// Every logo is an image that already ships in /public (Framer uses a cleaned
// copy of its file, see the import below). `ink` is the box (in source
// pixels: left, top, right, bottom) that the visible logo occupies inside its
// image, so logos with a lot of empty canvas can be drawn at the same optical
// size as tight ones. `weight` nudges that size (solid badges read heavier,
// thin wordmarks lighter). `matte` marks images with an opaque white
// background, which the tiles blend away. Tools with a matching service link
// to the services overview (looked up in the services menu, so it stays in sync).

// The Framer image in /public has a checkerboard baked into its "transparent"
// background; this copy is the same logo, cropped and keyed to real alpha.
import framerLogo from "@/components/home/tech/framer-logo.png";
import { servicesMenuGroups } from "./services-menu";

export type TechCategoryId =
  | "wordpress"
  | "ecommerce"
  | "builders"
  | "frontend"
  | "backend"
  | "crm"
  | "tools";

export type TechCategory = {
  id: TechCategoryId;
  label: string;
  blurb: string;
};

export type TechTool = {
  /**
   * Display name. A soft hyphen (\u00AD) or zero-width space (\u200B) marks
   * where a long name may wrap on the smallest tiles.
   */
  name: string;
  src: string;
  /** Intrinsic image size in pixels. */
  width: number;
  height: number;
  /** Visible logo box inside the image: [left, top, right, bottom]. */
  ink: readonly [number, number, number, number];
  categories: readonly TechCategoryId[];
  weight?: number;
  matte?: boolean;
  /** The service page for this tool, if there is one. */
  service?: { href: string; label: string };
};

export const techCategories: TechCategory[] = [
  {
    id: "wordpress",
    label: "WordPress",
    blurb:
      "Custom themes and plugins, Elementor builds and WooCommerce stores, extended with ACF, Yoast SEO, WPML and Gravity Forms.",
  },
  {
    id: "ecommerce",
    label: "E-commerce",
    blurb:
      "Shopify, WooCommerce, BigCommerce, PrestaShop and OpenCart stores, plus platform migrations that keep your SEO intact.",
  },
  {
    id: "builders",
    label: "Builders & CMS",
    blurb:
      "Webflow, Framer, Wix, Squarespace and Duda sites, hosting website builders and headless content with Contentful.",
  },
  {
    id: "frontend",
    label: "Frontend",
    blurb:
      "Pixel-perfect code from Figma designs: semantic HTML, modern CSS and fast interfaces in React and Next.js.",
  },
  {
    id: "backend",
    label: "Backend & Data",
    blurb:
      "Next.js web applications, APIs and databases with Node.js, PHP and Laravel, SQL and NoSQL stores, Firebase and Supabase.",
  },
  {
    id: "crm",
    label: "CRM & Automation",
    blurb:
      "CRM integrations and automated workflows that connect your website to HubSpot, Zoho and the sales tools you already use.",
  },
  {
    id: "tools",
    label: "Design & Tools",
    blurb:
      "Design hand-off, version control, API testing and deployment with Figma, Photoshop, GitHub, Postman and Vercel.",
  },
];

const serviceLinks = servicesMenuGroups.flatMap((group) => group.links);
const service = (slug: string) => {
  const link = serviceLinks.find((item) => item.slug === slug);
  return link ? { href: link.href, label: link.label } : undefined;
};

const home = (file: string) => `/assets/home/${file}`;
const demo = (file: string) => `/assets/demo/services/${file}`;

// Grid order: each category is one run of tiles. WooCommerce closes the
// WordPress run next to E-commerce, and Next.js closes Frontend next to
// Backend, so every category still lights up as one block.
export const techTools: TechTool[] = [
  // WordPress
  { name: "WordPress", src: demo("download-photoroom.png"), width: 225, height: 225, ink: [0, 0, 225, 225], categories: ["wordpress"], weight: 0.9, service: service("wordpress-website-development") },
  { name: "Elementor", src: home("download-1-720fb386.webp"), width: 225, height: 225, ink: [0, 0, 225, 225], categories: ["wordpress"], weight: 0.82, matte: true },
  { name: "ACF", src: home("download-1-1-1a622ceb.webp"), width: 225, height: 225, ink: [0, 0, 225, 225], categories: ["wordpress"], weight: 0.8, matte: true },
  { name: "Yoast SEO", src: home("download-2-1-e74f37ef.webp"), width: 225, height: 225, ink: [16, 0, 208, 224], categories: ["wordpress"], weight: 0.9, matte: true },
  { name: "WPML", src: home("images-1-dab652dd.webp"), width: 554, height: 554, ink: [73, 34, 481, 520], categories: ["wordpress"], weight: 0.9, matte: true },
  { name: "Gravity Forms", src: home("download-17-374f8ff1.png"), width: 196, height: 257, ink: [0, 0, 196, 257], categories: ["wordpress"], matte: true },
  { name: "Woo\u00ADCommerce", src: home("download-15-167968ac.webp"), width: 225, height: 225, ink: [4, 51, 221, 181], categories: ["wordpress", "ecommerce"], weight: 1.05, matte: true },

  // E-commerce
  { name: "Shopify", src: home("shopify-1-59f4996f.webp"), width: 512, height: 512, ink: [69, 43, 443, 469], categories: ["ecommerce"], service: service("shopify-website-development") },
  { name: "Big\u00ADCommerce", src: demo("download-22.png"), width: 225, height: 224, ink: [0, 1, 225, 224], categories: ["ecommerce"], weight: 0.8, matte: true, service: service("bigcommerce-website-development") },
  { name: "PrestaShop", src: demo("images-removebg-preview__1_-removebg-preview.png"), width: 259, height: 194, ink: [58, 25, 201, 168], categories: ["ecommerce"], service: service("prestashop-website-development") },
  { name: "OpenCart", src: demo("images__2_-removebg-preview.png"), width: 298, height: 169, ink: [83, 18, 215, 151], categories: ["ecommerce"], weight: 0.85, service: service("opencart-website-development") },

  // Builders & CMS
  { name: "Webflow", src: home("webflow_logo_icon_169218-db531753.webp"), width: 512, height: 512, ink: [0, 0, 512, 512], categories: ["builders"], weight: 0.82, service: service("webflow-website-development") },
  { name: "Framer", src: framerLogo.src, width: framerLogo.width, height: framerLogo.height, ink: [3, 3, 174, 237], categories: ["builders"], service: service("framer-website-development") },
  { name: "Wix", src: home("wix-ad656978.png"), width: 512, height: 512, ink: [2, 156, 510, 356], categories: ["builders"], weight: 0.95, service: service("wix-website-development") },
  { name: "Square\u00ADspace", src: home("squarespace-4e532ee3.png"), width: 512, height: 512, ink: [0, 0, 512, 512], categories: ["builders"], weight: 0.82, service: service("squarespace-website-development") },
  { name: "Duda", src: home("duda-logo-png_seeklogo-499386-6b5c05ad.png"), width: 600, height: 600, ink: [30, 179, 570, 421], categories: ["builders"], weight: 0.92, matte: true },
  { name: "Contentful", src: demo("42669e3b49c6837402b10bc76a1f6296-removebg-preview.png"), width: 500, height: 500, ink: [146, 130, 354, 366], categories: ["builders"], service: service("contentful-cms-development") },
  { name: "Hostinger", src: demo("images__3_-removebg-preview.png"), width: 225, height: 225, ink: [0, 0, 225, 225], categories: ["builders"], weight: 0.82, service: service("hostinger-website-builder-development") },
  { name: "Bluehost", src: demo("images.png"), width: 225, height: 225, ink: [0, 0, 225, 225], categories: ["builders"], weight: 0.8, service: service("bluehost-website-builder-development") },
  { name: "GoDaddy", src: demo("download-25.png"), width: 225, height: 225, ink: [0, 0, 225, 225], categories: ["builders"], weight: 0.8, service: service("godaddy-website-builder-development") },

  // Frontend
  { name: "HTML", src: home("icons8-html-5-100-6b89c28c.webp"), width: 100, height: 100, ink: [9, 4, 91, 96], categories: ["frontend"] },
  { name: "CSS", src: home("icons8-css-logo-100-d87bf9c2.webp"), width: 100, height: 100, ink: [16, 12, 84, 88], categories: ["frontend"] },
  { name: "Sass", src: home("icons8-sass-96-4d18c156.webp"), width: 96, height: 96, ink: [4, 14, 92, 80], categories: ["frontend"], weight: 1.05 },
  { name: "JavaScript", src: home("icons8-javascript-logo-100-731805de.webp"), width: 100, height: 100, ink: [9, 4, 91, 96], categories: ["frontend"] },
  { name: "TypeScript", src: home("icons8-typescript-96-51792603.webp"), width: 96, height: 96, ink: [12, 12, 84, 84], categories: ["frontend"], weight: 0.85 },
  { name: "Vue.js", src: home("icons8-vue-js-96-655a1f48.webp"), width: 96, height: 96, ink: [6, 16, 90, 88], categories: ["frontend"] },
  { name: "Angular", src: home("icons8-angularjs-96-27baa39b.webp"), width: 96, height: 96, ink: [6, 4, 90, 92], categories: ["frontend"] },
  { name: "React", src: home("icons8-react-80-1-419a7c6c.webp"), width: 80, height: 80, ink: [0, 4, 80, 76], categories: ["frontend"] },
  { name: "Next.js", src: home("icons8-next-js-96-62dc22dc.webp"), width: 96, height: 96, ink: [8, 8, 88, 88], categories: ["frontend", "backend"], weight: 0.85, service: service("full-stack-web-application-development-next-js") },

  // Backend & Data
  { name: "Node.js", src: home("icons8-node-js-96-c6247267.webp"), width: 96, height: 96, ink: [10, 5, 86, 91], categories: ["backend"] },
  { name: "PHP", src: home("icons8-php-logo-100-0716bb47.webp"), width: 100, height: 100, ink: [2, 24, 98, 76], categories: ["backend"], weight: 0.95 },
  { name: "Laravel", src: home("icons8-laravel-96-8be299fd.webp"), width: 96, height: 96, ink: [6, 6, 93, 93], categories: ["backend"] },
  { name: "MySQL", src: home("icons8-mysql-logo-96-088a629c.webp"), width: 96, height: 96, ink: [0, 22, 96, 74], categories: ["backend"], weight: 1.3 },
  { name: "PostgreSQL", src: home("icons8-postgresql-96-b578dd41.webp"), width: 96, height: 96, ink: [8, 10, 84, 90], categories: ["backend"] },
  { name: "MongoDB", src: home("icons8-mongodb-96-38da975d.webp"), width: 96, height: 96, ink: [12, 8, 84, 88], categories: ["backend"], weight: 0.95 },
  { name: "Redis", src: home("icons8-redis-logo-96-8f512bea.webp"), width: 96, height: 96, ink: [6, 10, 90, 88], categories: ["backend"] },
  { name: "Firebase", src: home("icons8-firebase-96-58aa4a83.webp"), width: 96, height: 96, ink: [16, 4, 80, 92], categories: ["backend"] },
  { name: "Supabase", src: home("icons8-supabase-96-03f61f4f.webp"), width: 96, height: 96, ink: [8, 9, 89, 88], categories: ["backend"] },

  // CRM & Automation
  { name: "HubSpot", src: home("Untitled-design-34-43fc0924.png"), width: 150, height: 150, ink: [0, 54, 150, 97], categories: ["crm"], weight: 1.15, matte: true, service: service("hubspot-crm-integration") },
  { name: "Salesforce", src: home("Untitled-design-46-5de4388f.png"), width: 150, height: 150, ink: [0, 23, 150, 127], categories: ["crm"], weight: 1.25, matte: true },
  { name: "Zoho", src: home("Untitled-design-54-caf5a2c3.png"), width: 150, height: 150, ink: [1, 42, 150, 106], categories: ["crm"], weight: 1.25, matte: true, service: service("zoho-crm-integration") },
  { name: "Pipedrive", src: home("Untitled-design-52-4f66b76f.png"), width: 150, height: 150, ink: [7, 59, 150, 91], categories: ["crm"], weight: 1.15, matte: true },
  { name: "Active\u00ADCampaign", src: home("Untitled-design-13-26b8cb43.png"), width: 150, height: 150, ink: [8, 69, 144, 84], categories: ["crm"], weight: 1.15, matte: true },
  { name: "Keap", src: home("Untitled-design-40-d01f1264.png"), width: 150, height: 150, ink: [24, 45, 145, 104], categories: ["crm"], weight: 1.1, matte: true },
  { name: "Monday.\u200Bcom", src: home("Untitled-design-42-b0512d57.png"), width: 150, height: 150, ink: [0, 63, 150, 88], categories: ["crm"], weight: 1.15, matte: true },
  { name: "Freshsales", src: home("Untitled-design-36-69eceb61.png"), width: 150, height: 150, ink: [0, 60, 150, 90], categories: ["crm"], weight: 1.15, matte: true },
  { name: "Zendesk Sell", src: home("Untitled-design-53-5143acb8.png"), width: 150, height: 150, ink: [19, 61, 135, 85], categories: ["crm"], weight: 1.15, matte: true },
  { name: "Insightly", src: home("Untitled-design-38-ad15f0c9.png"), width: 150, height: 150, ink: [0, 47, 150, 102], categories: ["crm"], weight: 1.1, matte: true },
  { name: "Copper", src: home("Untitled-design-12-7ba26971.png"), width: 150, height: 150, ink: [0, 60, 150, 90], categories: ["crm"], weight: 0.95, matte: true },
  { name: "SugarCRM", src: home("Untitled-design-49-0cb8abe3.png"), width: 150, height: 150, ink: [1, 59, 150, 92], categories: ["crm"], matte: true },
  { name: "Creatio", src: home("Untitled-design-41-14e9b251.png"), width: 150, height: 150, ink: [0, 63, 150, 97], categories: ["crm"], matte: true },

  // Design & Tools
  { name: "Figma", src: home("icons8-figma-96-0d5588d1.webp"), width: 96, height: 96, ink: [22, 6, 78, 90], categories: ["tools"] },
  { name: "Photoshop", src: home("icons8-adobe-photoshop-96-e89b6406.webp"), width: 96, height: 96, ink: [12, 12, 84, 84], categories: ["tools"], weight: 0.85 },
  { name: "GitHub", src: home("icons8-github-90-fed38614.webp"), width: 90, height: 90, ink: [9, 9, 81, 80], categories: ["tools"], weight: 0.95 },
  { name: "Postman", src: home("images-9a222412.webp"), width: 554, height: 554, ink: [0, 0, 554, 554], categories: ["tools"], weight: 0.82, matte: true },
  { name: "Vercel", src: home("icons8-vercel-100-dfb56f26.webp"), width: 100, height: 100, ink: [4, 4, 96, 96], categories: ["tools"], weight: 0.85 },
];

/** Plain display name, without the wrap hints. */
export const plainToolName = (tool: TechTool) => tool.name.replace(/[\u00AD\u200B]/g, "");

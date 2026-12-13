// Fallback for the Solutions mega menu in the site header. The live groups
// come from the Exprovia API (solutions/menu, see src/lib/exprovia-api.ts);
// the placeholder groups below show only when the API is down, and open the
// contact form. The promo, footer links and help text are used either way.

import type { MegaMenu, ServicesMenuLink } from "./services-menu";

const SOON = "/#contact";

const solution = (label: string, href = SOON): ServicesMenuLink => ({
  label,
  href,
});

export const solutionsMenu: MegaMenu = {
  key: "solutions",
  name: "solutions",
  groups: [
    {
      title: "Business Websites",
      icon: "globe",
      links: [
        solution("Corporate Websites"),
        solution("Personal Brand Sites"),
        solution("High-Converting Landing Pages"),
      ],
    },
    {
      title: "Online Selling",
      icon: "cart",
      links: [
        solution("Online Store Launch"),
        solution("Store Migration"),
        solution("Payment & Checkout Setup"),
      ],
    },
    {
      title: "Sales & CRM",
      icon: "plug",
      links: [
        solution("Lead Capture Funnels"),
        solution("CRM Setup & Sync"),
        solution("Email & Follow-up Automation"),
      ],
    },
    {
      title: "Booking & Listings",
      icon: "layers",
      links: [
        solution("Appointment Booking Sites"),
        solution("Restaurant & Menu Sites"),
        solution("Real Estate Listings"),
      ],
    },
    {
      title: "Custom Platforms",
      icon: "code",
      links: [
        solution("Client Portals"),
        solution("Admin Dashboards"),
        solution("Membership Sites"),
      ],
    },
    {
      title: "Growth & Care",
      icon: "shield",
      links: [
        solution("SEO-Ready Rebuilds"),
        solution("Speed Rescue"),
        solution("Ongoing Website Care"),
      ],
    },
  ],
  promo: {
    badge: "Not sure?",
    title: "Find the right fit",
    description:
      "Tell me what your business needs and I'll recommend the setup that fits it best.",
    cta: "Ask me",
    href: SOON,
  },
  all: {
    label: "All solutions",
    href: "/solutions/",
  },
  help: {
    text: "Looking for a specific platform? Browse every service I offer.",
    cta: "View services",
    href: "/services/",
  },
};

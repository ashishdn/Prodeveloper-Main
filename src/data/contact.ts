/**
 * Contact section data (home page, src/components/home/ContactSection.tsx).
 *
 * The contact method cards (email / WhatsApp / booking link) are only shown
 * for values that are filled in. Every value ships EMPTY on purpose: fill in
 * your real details here and the matching card appears next to the form.
 */

export type ContactDetails = {
  /**
   * Public email address, for example "hello@yourdomain.com".
   * Shown as a "mailto:" link. Leave "" to hide the email card.
   */
  email: string;
  /**
   * WhatsApp number in international format, with the country code, for
   * example "+880 1XXX-XXXXXX". Spaces, dashes and the leading "+" are fine:
   * the link (https://wa.me/<digits>) uses the digits only.
   * Leave "" to hide the WhatsApp card.
   */
  whatsapp: string;
  /**
   * Full URL of a booking page (Calendly, Cal.com, Google Calendar booking
   * page...). It must start with "https://". Leave "" to hide the card.
   */
  bookingUrl: string;
};

export const contactDetails: ContactDetails = {
  email: "",
  whatsapp: "",
  bookingUrl: "",
};

/**
 * "Project type" choices in the form (radio chips). The form and the Server
 * Action (src/app/actions/contact.ts) both accept only these values.
 */
export const projectTypes = [
  "WordPress",
  "Shopify",
  "Webflow",
  "Wix / Squarespace",
  "Next.js app",
  "Speed / SEO",
  "Integrations / CRM",
  "Other",
] as const;

/**
 * Optional "Budget" choices in the form. These are only ranges a visitor can
 * pick from, not prices: edit them freely to match the projects you take on.
 * The Server Action accepts only these values (or an empty choice).
 */
export const budgetOptions = [
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $5,000",
  "$5,000+",
  "Not sure yet",
] as const;

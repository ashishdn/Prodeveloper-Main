import { budgetOptions, projectTypes } from "@/data/contact";

/**
 * Contact form rules, shared by the form (instant feedback in the browser)
 * and the Server Action (src/app/actions/contact.ts), which checks every
 * submission again: the browser checks are only a convenience.
 */

export const CONTACT_LIMITS = {
  name: 80,
  email: 254,
  messageMin: 10,
  message: 2000,
} as const;

/** Shown when a valid message cannot be delivered (no webhook, timeout...). */
export const CONTACT_SEND_ERROR =
  "Sorry, your message could not be sent right now. Please try again later.";

export type ContactField = "name" | "email" | "projectType" | "budget" | "message";

/** Field order, top to bottom: the first invalid one gets focus. */
export const CONTACT_FIELDS: readonly ContactField[] = [
  "name",
  "email",
  "projectType",
  "budget",
  "message",
];

export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactFormState =
  | { status: "idle" }
  | { status: "invalid"; errors: ContactErrors }
  | { status: "error"; message: string }
  | { status: "success"; firstName: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/** Reads and tidies the submitted fields (trimmed, single-spaced name, \n line breaks). */
export function readContactValues(formData: FormData): ContactValues {
  return {
    name: text(formData, "name").replace(/\s+/g, " ").trim(),
    email: text(formData, "email").trim(),
    projectType: text(formData, "projectType").trim(),
    budget: text(formData, "budget").trim(),
    // Form submissions turn line breaks into \r\n; count them as one character,
    // like the textarea's maxLength does.
    message: text(formData, "message").replace(/\r\n?/g, "\n").trim(),
  };
}

/** Returns one message per invalid field; an empty object means valid. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const { name, email, projectType, budget, message } = values;

  if (!name) errors.name = "Please enter your name.";
  else if (name.length > CONTACT_LIMITS.name)
    errors.name = `Please keep your name to ${CONTACT_LIMITS.name} characters or fewer.`;

  if (!email) errors.email = "Please enter your email address.";
  else if (email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(email))
    errors.email = "Please enter a valid email address, like name@company.com.";

  if (projectType && !(projectTypes as readonly string[]).includes(projectType))
    errors.projectType = "Please choose one of the project types.";

  if (budget && !(budgetOptions as readonly string[]).includes(budget))
    errors.budget = "Please choose one of the budget ranges.";

  if (!message) errors.message = "Please tell me a little about your project.";
  else if (message.length < CONTACT_LIMITS.messageMin)
    errors.message = `Please add a little more detail (at least ${CONTACT_LIMITS.messageMin} characters).`;
  else if (message.length > CONTACT_LIMITS.message)
    errors.message = `Please keep your message to ${CONTACT_LIMITS.message.toLocaleString("en-US")} characters or fewer.`;

  return errors;
}

export function hasErrors(errors: ContactErrors) {
  return Object.keys(errors).length > 0;
}

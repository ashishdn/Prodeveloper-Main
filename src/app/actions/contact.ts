"use server";

import {
  CONTACT_SEND_ERROR,
  hasErrors,
  readContactValues,
  validateContact,
  type ContactFormState,
} from "@/components/home/contact/validation";

/** How long the webhook may take before the visitor sees the error message. */
const WEBHOOK_TIMEOUT_MS = 8000;

const NOT_DELIVERED = "[contact form] A visitor's message was NOT delivered:";

/** The webhook URL from the environment, or null (after logging why) when unusable. */
function webhookEndpoint(): URL | null {
  const value = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!value) {
    console.error(
      `${NOT_DELIVERED} the CONTACT_WEBHOOK_URL environment variable is not set. ` +
        "Set it (in .env.local, or in your hosting provider's environment settings) " +
        "to the URL that should receive contact form submissions as a JSON POST " +
        "(Zapier, Make, n8n, a CRM or your own endpoint), then restart the server.",
    );
    return null;
  }
  let url: URL | null = null;
  try {
    url = new URL(value);
  } catch {
    // reported below
  }
  if (!url || (url.protocol !== "https:" && url.protocol !== "http:")) {
    console.error(`${NOT_DELIVERED} CONTACT_WEBHOOK_URL is not a valid http(s) URL.`);
    return null;
  }
  return url;
}

/**
 * Home page contact form (src/components/home/contact/ContactForm.tsx).
 *
 * Checks every submission again on the server, quietly drops bot submissions
 * (honeypot), then POSTs the message as JSON to the CONTACT_WEBHOOK_URL
 * environment variable:
 *   { name, email, projectType, budget, message, page: "home", submittedAt }
 * Without that variable nothing can be delivered: the visitor gets a friendly
 * error and the server log says what is missing.
 */
export async function sendContactMessage(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot: a field people never see. Bots that fill it in get the normal
  // success answer, and nothing is sent.
  const trap = formData.get("website");
  if (typeof trap === "string" && trap.trim() !== "") {
    return { status: "success", firstName: "" };
  }

  const values = readContactValues(formData);
  const errors = validateContact(values);
  if (hasErrors(errors)) return { status: "invalid", errors };

  const endpoint = webhookEndpoint();
  if (!endpoint) return { status: "error", message: CONTACT_SEND_ERROR };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        projectType: values.projectType,
        budget: values.budget,
        message: values.message,
        page: "home",
        submittedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error(
        `${NOT_DELIVERED} the webhook answered HTTP ${response.status} ${response.statusText}.`,
      );
      return { status: "error", message: CONTACT_SEND_ERROR };
    }
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      console.error(
        `${NOT_DELIVERED} the webhook did not answer within ${WEBHOOK_TIMEOUT_MS / 1000} seconds.`,
      );
    } else {
      console.error(`${NOT_DELIVERED} the webhook request failed.`, error);
    }
    return { status: "error", message: CONTACT_SEND_ERROR };
  }

  return { status: "success", firstName: values.name.split(" ")[0] };
}

import type { CSSProperties, ReactNode } from "react";
import { SpotlightArea } from "@/components/Spotlight";
import { contactDetails, type ContactDetails } from "@/data/contact";
import { Icon, icons } from "./icons";

type Method = {
  key: string;
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
};

/** Builds a card for each contact detail that is filled in (and usable). */
function methodsFrom({ email, whatsapp, bookingUrl }: ContactDetails): Method[] {
  const methods: Method[] = [];
  const address = email.trim();
  if (address.includes("@")) {
    methods.push({
      key: "email",
      label: "Email",
      value: address,
      href: `mailto:${address}`,
      icon: icons.mail,
    });
  }
  const digits = whatsapp.replace(/\D/g, "");
  if (digits.length >= 8) {
    methods.push({
      key: "whatsapp",
      label: "WhatsApp",
      value: whatsapp.trim(),
      href: `https://wa.me/${digits}`,
      icon: icons.chat,
      external: true,
    });
  }
  const booking = bookingUrl.trim();
  if (booking.startsWith("https://")) {
    let host = booking;
    try {
      host = new URL(booking).host.replace(/^www\./, "");
    } catch {
      // keep the raw value
    }
    methods.push({
      key: "booking",
      label: "Book a call",
      value: host,
      href: booking,
      icon: icons.calendar,
      external: true,
    });
  }
  return methods;
}

/**
 * Other ways to get in touch (email / WhatsApp / booking link), from
 * src/data/contact.ts. Renders nothing until at least one is filled in.
 */
export default function ContactMethods({ style }: { style?: CSSProperties }) {
  const methods = methodsFrom(contactDetails);
  if (methods.length === 0) return null;

  // In the two-column grid an email address needs a full row, and so does a
  // card that would otherwise sit alone on its row.
  const pairs = methods.filter((method) => method.key !== "email").length;
  const isWide = (method: Method, index: number) =>
    method.key === "email" || (pairs % 2 === 1 && index === methods.length - 1);

  return (
    <div className="pd-contact__methods" data-reveal style={style}>
      <h3 className="pd-contact__kicker">Prefer another way?</h3>
      <SpotlightArea className="pd-contact__method-area">
        <ul className="pd-contact__method-list">
          {methods.map((method, index) => (
            <li key={method.key} data-wide={isWide(method, index) || undefined}>
              <a
                className="pd-contact__method"
                data-method={method.key}
                data-spotlight
                href={method.href}
                {...(method.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="pd-contact__method-icon">
                  <Icon>{method.icon}</Icon>
                </span>
                <span className="pd-contact__method-text">
                  <span className="pd-contact__method-label">{method.label}</span>
                  <span className="pd-contact__method-value">{method.value}</span>
                </span>
                <Icon className="pd-contact__method-go">{icons.arrowUpRight}</Icon>
                {method.external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          ))}
        </ul>
      </SpotlightArea>
    </div>
  );
}

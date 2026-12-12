import type { CSSProperties, ReactNode } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import ContactForm from "./contact/ContactForm";
import ContactMethods from "./contact/ContactMethods";
import { Icon, StarIcon, icons } from "./contact/icons";

// Contact: the last home section, on the dark surface, running straight into
// the dark footer (whose own CTA card is hidden on this page).
// Large screens: intro, "what happens next" and trust facts on the left, the
// form card on the right. Smaller screens: intro, trust facts, form, steps.
// Styles: src/styles/sections/contact.css

const reveal = (index: number) => ({ "--reveal-i": index }) as CSSProperties;

// Rendered only where this section is: the footer's CTA card would repeat this
// call to action, and its faint grid fades in below the seam instead of
// drawing a line where the two meet. (A page-scoped <style> rather than
// body:has(#contact), which makes Chrome re-check every style on each DOM
// change and stutters scrolling.)
const FOOTER_JOIN_CSS = `
.pd-footer__cta-wrap{display:none}
footer.pd-footer::before{
  -webkit-mask-image:linear-gradient(180deg,transparent,black 140px,transparent 70%);
  mask-image:linear-gradient(180deg,transparent,black 140px,transparent 70%);
}`;

const nextSteps = [
  {
    title: "Share your idea",
    text: "Tell me what you want to build, which platform you use and what matters most to you.",
  },
  {
    title: "Get a clear plan & estimate",
    text: "I review your message and reply by email with the scope, the approach and an estimate.",
  },
  {
    title: "Kick-off",
    text: "Once the plan feels right, we start building, with clear updates along the way.",
  },
];

const trustPoints: { value: string; label: string; icon: ReactNode; star?: boolean }[] = [
  { value: "4.9/5", label: "Average rating", icon: <StarIcon />, star: true },
  { value: "260+", label: "Happy clients", icon: <Icon>{icons.users}</Icon> },
  { value: "24/7", label: "Support", icon: <Icon>{icons.headset}</Icon> },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="pd-surface pd-surface--dark pd-contact px-6 pt-20 pb-16 md:pt-28 lg:pt-32 lg:pb-20"
    >
      <style>{FOOTER_JOIN_CSS}</style>
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-contact__layout">
          <div className="pd-contact__intro" data-reveal>
            <SectionHeading
              align="left"
              tone="dark"
              eyebrow="Contact"
              title="Let's build your"
              accent="next website"
              description="Planning a new website, a redesign, a platform move or a speed boost? Tell me about it, and I'll come back to you with a clear plan and an honest estimate."
            />
          </div>

          <ul className="pd-contact__trust" data-reveal style={reveal(1)}>
            {trustPoints.map((point) => (
              <li key={point.label} className="pd-contact__trust-item">
                <span
                  className="pd-contact__trust-icon"
                  data-star={point.star || undefined}
                  aria-hidden="true"
                >
                  {point.icon}
                </span>
                <span className="pd-contact__trust-text">
                  <strong className="pd-contact__trust-value">{point.value}</strong>
                  <span className="pd-contact__trust-label">{point.label}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="pd-contact__form-col" data-reveal style={reveal(1)}>
            <ContactForm />
          </div>

          <div className="pd-contact__next" data-reveal style={reveal(2)}>
            <h3 className="pd-contact__kicker">What happens next</h3>
            <ol className="pd-contact__steps">
              {nextSteps.map((step, index) => (
                <li key={step.title} className="pd-contact__step">
                  <span className="pd-contact__step-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div className="pd-contact__step-body">
                    <h4 className="pd-contact__step-title">{step.title}</h4>
                    <p className="pd-contact__step-text">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <ContactMethods style={reveal(3)} />
        </div>
      </div>
    </section>
  );
}

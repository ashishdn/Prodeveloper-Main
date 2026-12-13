import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SpotlightArea } from "@/components/Spotlight";
import branding from "@/data/branding.json";

function ChatIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

/**
 * "Still have questions?" card. The FAQ renders it twice: in the sticky left
 * column on large screens and after the questions on smaller ones, so the
 * reading and tab order always match what is on screen.
 */
export default function FaqHelpCard({
  className = "",
  revealIndex = 0,
  more = { href: "/faq/", label: "View all FAQs" },
}: {
  className?: string;
  revealIndex?: number;
  /** The text link next to the button. */
  more?: { href: string; label: string };
}) {
  return (
    <SpotlightArea className={`pd-faq__help ${className}`}>
      <div
        className="pd-faq__help-card"
        data-spotlight
        data-reveal
        style={{ "--reveal-i": revealIndex } as CSSProperties}
      >
        <div className="pd-faq__help-intro">
          <span className="pd-faq__avatar">
            <span className="pd-faq__avatar-photo">
              {/* Shown at 50px but zoomed 1.6x in faq.css, so ~80px wide. */}
              <Image
                src={branding.portrait}
                alt="Nizam Uddin"
                width={112}
                height={112}
                sizes="80px"
              />
            </span>
            <span className="pd-faq__avatar-badge" aria-hidden="true">
              <ChatIcon />
            </span>
          </span>
          <div className="pd-faq__help-copy">
            <h3 className="pd-faq__help-title">Still have questions?</h3>
            <p className="pd-faq__help-text">
              Can&apos;t find your answer? Ask me directly.
            </p>
          </div>
        </div>

        <div className="pd-faq__help-actions">
          <Link href="/#contact" className="pd-btn pd-btn--sm">
            <span>Ask me anything</span>
            <ButtonIcon direction="down" />
          </Link>
          <Link href={more.href} className="pd-faq__more">
            <span>{more.label}</span>
            <ArrowRight />
          </Link>
        </div>
      </div>
    </SpotlightArea>
  );
}

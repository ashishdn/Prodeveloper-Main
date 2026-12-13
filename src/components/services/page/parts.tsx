import { SectionHeading } from "@/components/SectionHeading";
import type { SectionHead } from "@/lib/service-page";

/** The last `words` words of a heading get the green accent. */
export function splitAccent(text: string, words = 2) {
  const parts = text.split(/\s+/).filter(Boolean);
  if (parts.length <= words) return { lead: "", accent: text };
  return { lead: parts.slice(0, -words).join(" "), accent: parts.slice(-words).join(" ") };
}

/** A section heading from the API's eyebrow / heading / intro. */
export function SpHeading({
  head,
  tone = "light",
  align = "center",
  className = "",
}: {
  head: SectionHead;
  tone?: "light" | "dark";
  align?: "center" | "left";
  className?: string;
}) {
  const { lead, accent } = splitAccent(head.heading);
  return (
    <div data-reveal className={className}>
      <SectionHeading
        tone={tone}
        align={align}
        eyebrow={head.eyebrow || undefined}
        title={lead}
        accent={accent}
        description={head.intro || undefined}
      />
    </div>
  );
}

export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="m5 12 4 4L19 6" />
    </svg>
  );
}

export function CrossIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="m7 7 10 10M7 17 17 7" />
    </svg>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

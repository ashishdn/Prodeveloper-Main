import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { RatingScore } from "@/components/reviews/LiveRating";
import { plus, siteStats } from "@/data/site-stats";
import type { Surface } from "./CaseStudySections";

// The footer's own CTA card would repeat this call to action right below it,
// so it is hidden on this page (page-scoped <style>; no body:has()).
const HIDE_FOOTER_CTA = `.pd-footer__cta-wrap{display:none}`;

const trustPoints = [
  { value: plus(siteStats.projects), label: "Projects delivered" },
  { value: <><RatingScore />/5</>, label: "Average rating" },
  { value: "24/7", label: "Support" },
];

// Closing call to action: a dark card on a light section, so it stands apart
// from the dark footer below it.
export default function CaseStudyCta({ name, surface }: { name: string; surface: Surface }) {
  return (
    <section className={`pd-surface pd-surface--${surface} pd-case-cta px-6 py-20 md:py-28`}>
      <style>{HIDE_FOOTER_CTA}</style>
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-case-cta__card" data-reveal="scale">
          <SectionHeading
            tone="dark"
            eyebrow="Open for new projects"
            title="Want a website like"
            accent={`${name}?`}
            description="Tell me what you want to build and which platform you use. I'll come back to you with a clear plan and an honest estimate."
          />
          <div className="pd-case-cta__actions">
            <Link href="/#contact" className="pd-btn">
              <span>Start a similar project</span>
              <ButtonIcon />
            </Link>
            <Link href="/work" className="pd-btn pd-btn--light">
              <span>Browse all projects</span>
              <ButtonIcon />
            </Link>
          </div>
          <ul className="pd-case-cta__trust">
            {trustPoints.map((point) => (
              <li key={point.label}>
                <strong>{point.value}</strong>
                <span>{point.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

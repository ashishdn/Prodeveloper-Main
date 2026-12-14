import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { RatingScore } from "@/components/reviews/LiveRating";
import { plus, siteStats } from "@/data/site-stats";

// The footer's own CTA card would repeat this call to action right below it,
// so it is hidden on this page, and the footer's faint grid fades in below the
// seam (same page-scoped <style> as the home contact section; no body:has()).
const FOOTER_JOIN_CSS = `
.pd-footer__cta-wrap{display:none}
footer.pd-footer::before{
  -webkit-mask-image:linear-gradient(180deg,transparent,black 140px,transparent 70%);
  mask-image:linear-gradient(180deg,transparent,black 140px,transparent 70%);
}`;

const trustPoints = [
  { value: plus(siteStats.projects), label: "Projects delivered" },
  { value: <><RatingScore />/5</>, label: "Average rating" },
  { value: "24/7", label: "Support" },
];

// Closing call to action on the dark surface, running into the footer.
export default function CaseStudyCta({ name }: { name: string }) {
  return (
    <section className="pd-surface pd-surface--dark pd-case-cta px-6 pt-20 pb-16 md:pt-28 md:pb-20">
      <style>{FOOTER_JOIN_CSS}</style>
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

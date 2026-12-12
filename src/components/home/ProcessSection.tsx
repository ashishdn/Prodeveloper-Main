import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import ProcessTimeline from "./process/ProcessTimeline";

// Our Process: how a website project runs, from discovery to support.
// The steps live in ./process/steps.tsx, the scroll-tracked layout in
// ./process/ProcessTimeline.tsx (client) and the styles in
// src/styles/sections/process.css.
export default function ProcessSection() {
  return (
    <section
      id="process"
      className="pd-surface pd-surface--soft pd-process px-6 py-20 md:py-28 lg:py-32"
    >
      <div className="relative mx-auto max-w-7xl">
        <ProcessTimeline
          intro={
            <SectionHeading
              align="left"
              eyebrow="Our Process"
              title="How Your Project"
              accent="Comes to Life"
              description="Six clear steps I follow on every WordPress, Shopify, Webflow, Wix or Next.js build, so you always know what's happening, what's next and what you'll receive."
            />
          }
          cta={
            <>
              <Link href="#contact" className="pd-btn">
                <span>Start Your Project</span>
                <ButtonIcon />
              </Link>
              <span className="pd-process__open">
                <span className="pd-process__open-dot" aria-hidden="true" />
                Open for new projects
              </span>
            </>
          }
        />
      </div>
    </section>
  );
}

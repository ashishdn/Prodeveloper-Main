import { SectionHeading } from "@/components/SectionHeading";
import TechStackExplorer from "./tech/TechStackExplorer";

// Home "Tech stack": every platform and tool, grouped into categories. Picking
// a category highlights its tiles in place (the grid never reflows).
// Styles: src/styles/sections/tech.css
export default function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="pd-surface pd-surface--white pd-tech px-6 py-20 md:py-28 lg:py-32"
    >
      <div className="relative mx-auto max-w-7xl">
        <div data-reveal>
          <SectionHeading
            eyebrow="Tech Stack"
            title="The tools behind"
            accent="every build"
            description="From WordPress and Shopify stores to custom Next.js apps and CRM automations: the platforms, frameworks and tools I use to ship fast, reliable websites."
          />
        </div>
        <TechStackExplorer />
      </div>
    </section>
  );
}

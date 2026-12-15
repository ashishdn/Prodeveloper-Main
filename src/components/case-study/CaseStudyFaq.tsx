import { SectionHeading } from "@/components/SectionHeading";
import FaqAccordion from "@/components/home/faq/FaqAccordion";
import FaqHelpCard from "@/components/home/faq/FaqHelpCard";
import type { CaseStudyModel } from "./model";
import type { Surface } from "./CaseStudySections";

/*
 * Questions about the project, answered from its own data only (see faqFor in
 * model.ts), in the same layout and accordion as the home and service FAQs.
 * Styles: src/styles/sections/faq.css
 */
export default function CaseStudyFaq({ study, surface }: { study: CaseStudyModel; surface: Surface }) {
  if (study.faq.length < 2) return null;
  return (
    <section id="faq" className={`pd-surface pd-surface--${surface} pd-faq px-6 py-20 md:py-28 lg:py-32`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-faq__layout">
          <div className="pd-faq__aside">
            <SectionHeading
              align="left"
              eyebrow="Project FAQ"
              title="Questions about"
              accent="this project"
              description={`Quick answers on how ${study.name} was built and what it includes.`}
            />
            <FaqHelpCard className="max-lg:hidden" revealIndex={1} />
          </div>
          <FaqAccordion items={study.faq} />
          <FaqHelpCard className="lg:hidden" />
        </div>
      </div>
    </section>
  );
}

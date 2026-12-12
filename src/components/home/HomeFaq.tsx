import { SectionHeading } from "@/components/SectionHeading";
import { faqItems } from "@/data/faqs";
import FaqAccordion, { type FaqEntry } from "./faq/FaqAccordion";
import FaqHelpCard from "./faq/FaqHelpCard";

// The questions a first-time visitor needs most, in reading order: what I
// build, speed and security, migrations, page builders, responsive/SEO,
// support after launch, and how to start. The full list lives on /faq/.
const HOME_FAQ_IDS = ["faq-1", "faq-2", "faq-4", "faq-5", "faq-7", "faq-11", "faq-12"];

const homeFaqs: FaqEntry[] = HOME_FAQ_IDS.flatMap((id) => {
  const item = faqItems.find((faq) => faq.id === id);
  return item ? [{ id: item.id, question: item.question, answer: item.answer }] : [];
});

/**
 * Home FAQ (soft surface, between the white Tech Stack and the dark Contact).
 * Large screens: sticky heading + "Still have questions?" card on the left,
 * the accordion on the right. Smaller screens: one column, card last.
 * Styles: src/styles/sections/faq.css
 */
export default function HomeFaq() {
  return (
    <section
      id="faq"
      className="pd-surface pd-surface--soft pd-faq px-6 py-20 md:py-28 lg:py-32"
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-faq__layout">
          <div className="pd-faq__aside">
            <div data-reveal>
              <SectionHeading
                align="left"
                eyebrow="FAQ"
                title="Questions,"
                accent="answered"
                description="Straight answers about what I build, switching platforms, speed and security, and support after launch."
              />
            </div>
            <FaqHelpCard className="max-lg:hidden" revealIndex={1} />
          </div>

          <FaqAccordion items={homeFaqs} />

          <FaqHelpCard className="lg:hidden" />
        </div>
      </div>
    </section>
  );
}

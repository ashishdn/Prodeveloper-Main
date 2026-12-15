import FaqAccordion from "@/components/home/faq/FaqAccordion";
import FaqHelpCard from "@/components/home/faq/FaqHelpCard";
import type { ServicePage } from "@/lib/service-page";
import { SpHeading } from "./parts";

/**
 * This service's FAQ (soft), in the same layout and accordion as the home
 * FAQ: sticky heading and help card on the left, questions on the right.
 * Styles: src/styles/sections/faq.css
 */
export default function SpFaq({ faq, surface = "soft" }: { faq: ServicePage["faq"]; surface?: "white" | "soft" }) {
  if (!faq.items.length) return null;
  const items = faq.items.map((item, index) => ({ id: `service-faq-${index + 1}`, ...item }));
  return (
    <section id="faq" className={`pd-surface pd-surface--${surface} pd-faq px-6 py-20 md:py-28 lg:py-32`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-faq__layout">
          <div className="pd-faq__aside">
            <SpHeading head={faq} align="left" />
            <FaqHelpCard className="max-lg:hidden" revealIndex={1} />
          </div>
          <FaqAccordion items={items} />
          <FaqHelpCard className="lg:hidden" />
        </div>
      </div>
    </section>
  );
}

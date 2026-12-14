import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageHero from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import FaqAccordion, { type FaqEntry } from "@/components/home/faq/FaqAccordion";
import FaqHelpCard from "@/components/home/faq/FaqHelpCard";
import { faqItems } from "@/data/faqs";
import { plus, siteStats } from "@/data/site-stats";

export const metadata: Metadata = {
  title: { absolute: "FAQ | Prodeveloper_2" },
  description:
    "Answers about web development services, design, migrations, security, and project support.",
  alternates: { canonical: "/faq/" },
};

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

// Every question from src/data/faqs.ts, grouped by topic. The numbers run on
// across the groups, so each question keeps one number.
const topics: { id: string; title: string; ids: string[]; icon: ReactNode }[] = [
  {
    id: "services",
    title: "Services & platforms",
    ids: ["faq-1", "faq-5", "faq-6", "faq-10"],
    icon: (
      <>
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </>
    ),
  },
  {
    id: "design",
    title: "Design & migration",
    ids: ["faq-8", "faq-3", "faq-4"],
    icon: (
      <>
        <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      </>
    ),
  },
  {
    id: "performance",
    title: "Speed, SEO & hosting",
    ids: ["faq-2", "faq-7", "faq-9"],
    icon: <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />,
  },
  {
    id: "working-together",
    title: "Working together",
    ids: ["faq-12", "faq-11"],
    icon: (
      <>
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      </>
    ),
  },
];

const groups = (() => {
  let start = 0;
  return topics.map((topic) => {
    const items: FaqEntry[] = topic.ids.flatMap((id) => {
      const item = faqItems.find((faq) => faq.id === id);
      return item ? [{ id: item.id, question: item.question, answer: item.answer }] : [];
    });
    const group = { ...topic, items, start };
    start += items.length;
    return group;
  });
})();

// Hero (dark) > Questions by topic (soft) > Footer (dark). Same accordion and
// "Still have questions?" card as the home FAQ. Large screens: heading and
// topic links stay on the left while the questions scroll.
export default function FaqPage() {
  return (
    <>
      <PageHero
        variant="showcase"
        badge="Knowledge Base"
        badgePulse
        title="Clarity in Logic,"
        outline="Transparency in Delivery."
        description="Get detailed insights into my development workflow, security protocols, and commitment to project excellence. I believe in clear communication as the foundation of every successful partnership."
        stats={[
          { value: plus(siteStats.years), label: "Years Experience" },
          { value: "Global", label: "Client Base" },
          { value: "100%", label: "Satisfaction" },
          { value: "24/7", label: "Support" },
        ]}
      />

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
                  title="Every question,"
                  accent="answered"
                  description={`All ${faqItems.length} questions clients ask me most, grouped by topic: what I build, design and migrations, speed and security, and how we work together.`}
                />
              </div>

              <nav aria-label="FAQ topics" className="max-lg:hidden" data-reveal>
                <ul className="pd-faq-topics">
                  {groups.map((group) => (
                    <li key={group.id}>
                      <a href={`#faq-${group.id}`} className="pd-faq-topics__link">
                        <span className="pd-faq-topics__icon">
                          <Icon>{group.icon}</Icon>
                        </span>
                        <span className="pd-faq-topics__label">{group.title}</span>
                        <span className="pd-faq-topics__count">{group.items.length}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="pd-faq-groups">
              {groups.map((group, index) => (
                <section
                  key={group.id}
                  id={`faq-${group.id}`}
                  className="pd-faq-group"
                  aria-labelledby={`faq-${group.id}-title`}
                >
                  <div className="pd-faq-group__head" data-reveal>
                    <h2 id={`faq-${group.id}-title`} className="pd-faq-group__title">
                      {group.title}
                    </h2>
                    <span className="pd-faq-group__count">
                      {group.items.length} questions
                    </span>
                  </div>
                  <FaqAccordion items={group.items} start={group.start} openFirst={index === 0} />
                </section>
              ))}

              {/* After the questions, so the sticky topic list stays short
                  enough to fit under the header. */}
              <FaqHelpCard more={{ href: "/client-feedback/", label: "Read client reviews" }} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

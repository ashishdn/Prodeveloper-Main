import type { CSSProperties } from "react";
import { Accordion, type AccordionItem } from "@/components/Accordion";
import { faqItems as sharedFaqItems } from "@/data/faqs";
import { SectionHeading } from "@/components/SectionHeading";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";

const faqItems = sharedFaqItems.slice(0, 8) satisfies readonly AccordionItem[];

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="pd_reveal relative py-20 md:py-28 lg:py-32 px-6 overflow-hidden bg-white"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={
            {
              backgroundImage:
                "linear-gradient(rgb(var(--rgb-brand-dark)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--rgb-brand-dark)) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            } as CSSProperties
          }
        ></div>

        <div className="absolute top-0 right-0 w-125 h-125 bg-brand-green/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 md:mb-16 gap-10">
          <SectionHeading
            align="left"
            eyebrow="Support Centre"
            title="Frequently Asked"
            accent="Questions"
            description="Everything you need to know about our process, performance, and partnership."
            className="max-w-3xl"
          />

          <div className="hidden lg:flex items-center gap-6 p-6 bg-slate-50 rounded-[2.5rem] border border-slate-100 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-brand-dark flex items-center justify-center text-brand-green">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                ></path>
              </svg>
            </div>

            <div>
              <p className="text-slate-900 font-black text-sm leading-none tracking-tight">
                {"Active Support"}
              </p>

              <p className="text-slate-400 text-[9px] font-bold uppercase tracking-widest mt-1">
                {"Ready to help you"}
              </p>
            </div>
          </div>
        </div>

        <Accordion items={faqItems} columns={2} />

        <div className="relative z-10 mt-14 flex flex-col items-center gap-5 text-center md:mt-20">
          <p className="text-lg font-semibold text-slate-900">
            Still have questions?{" "}
            <span className="font-medium text-slate-500">
              Browse the full list of answers.
            </span>
          </p>
          <Link href="/faq/" className="pd-btn">
            <span>View All FAQs</span>
            <ButtonIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

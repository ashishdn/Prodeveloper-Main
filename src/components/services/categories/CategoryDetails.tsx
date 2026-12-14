import { SectionHeading } from "@/components/SectionHeading";
import FaqAccordion from "@/components/home/faq/FaqAccordion";
import FaqHelpCard from "@/components/home/faq/FaqHelpCard";
import { CheckIcon } from "@/components/services/page/parts";
import { categoryContent } from "@/data/category-content";
import type { ServiceCategory } from "@/lib/exprovia-content";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * "Overview" (white): what the category is about as a whole, from
 * src/data/category-content.ts. A sticky side with the heading, the
 * category's tags and who it is for; beside it the introduction, what the
 * category helps with and how a project runs. Hidden for a category without
 * written content. Styles: .pd-cat-ov-* in service-categories.css
 */
export function CategoryOverview({ category }: { category: ServiceCategory }) {
  const content = categoryContent[category.slug];
  if (!content) return null;

  return (
    <section id="overview" className="pd-surface pd-surface--white pd-cat-ov px-6 py-20 md:py-28 lg:py-32">
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-cat-ov__layout">
          <div className="pd-cat-ov__aside">
            <div data-reveal>
              <SectionHeading align="left" eyebrow="Overview" title={content.title} accent={content.accent} />
            </div>

            {category.tags.length > 0 && (
              <ul className="pd-cat-ov__tags" aria-label={`${category.name} topics`}>
                {category.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}

            {content.fit.length > 0 && (
              <div className="pd-cat-ov__fit">
                <h3 className="pd-cat-ov__label">Right for you if</h3>
                <ul className="pd-cat-ov__checks">
                  {content.fit.map((text) => (
                    <li key={text}>
                      <span aria-hidden="true">
                        <CheckIcon className="size-3" />
                      </span>
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="pd-cat-ov__main">
            <div className="pd-cat-ov__prose" data-reveal>
              {content.intro.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            {content.benefits.length > 0 && (
              <div className="pd-cat-ov__block">
                <h3 className="pd-cat-ov__subhead">What {category.name} helps you do</h3>
                <ul className="pd-cat-ov__grid">
                  {content.benefits.map((item) => (
                    <li key={item.title} className="pd-cat-ov__item" data-reveal>
                      <h4 className="pd-cat-ov__title">{item.title}</h4>
                      <p className="pd-cat-ov__intro">{item.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {content.approach.length > 0 && (
              <div className="pd-cat-ov__block">
                <h3 className="pd-cat-ov__subhead">How a project runs</h3>
                <ol className="pd-cat-ov__steps">
                  {content.approach.map((step, index) => (
                    <li key={step.title} data-reveal>
                      <span className="pd-cat-ov__num" aria-hidden="true">
                        {pad(index + 1)}
                      </span>
                      <div className="min-w-0">
                        <h4 className="pd-cat-ov__title">{step.title}</h4>
                        <p className="pd-cat-ov__intro">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Category FAQ (white): questions about the category as a whole, from
 * src/data/category-content.ts, in the home FAQ layout, plus FAQPage
 * structured data. Hidden for a category without written content.
 */
export function CategoryFaq({ category }: { category: ServiceCategory }) {
  const items = (categoryContent[category.slug]?.faq ?? []).map((item, index) => ({
    id: `category-faq-${index + 1}`,
    ...item,
  }));
  if (!items.length) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section id="faq" className="pd-surface pd-surface--white pd-faq px-6 py-20 md:py-28 lg:py-32">
      <script
        type="application/ld+json"
        // "<" is escaped, so the text cannot close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-faq__layout">
          <div className="pd-faq__aside">
            <div data-reveal>
              <SectionHeading
                align="left"
                eyebrow="FAQ"
                title="Questions about"
                accent={category.name}
                description={`Clear answers to the questions people ask most about ${category.name}.`}
              />
            </div>
            <FaqHelpCard className="max-lg:hidden" revealIndex={1} />
          </div>
          <FaqAccordion items={items} />
          <FaqHelpCard className="lg:hidden" />
        </div>
      </div>
    </section>
  );
}

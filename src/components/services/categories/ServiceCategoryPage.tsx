import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import InViewFlag from "@/components/InViewFlag";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import ResponsiveImage from "@/components/insights/ResponsiveImage";
import { ApiIcon } from "@/components/services/page/ApiIcon";
import { CheckIcon, splitAccent } from "@/components/services/page/parts";
import type { ServiceCategory } from "@/lib/exprovia-content";
import { CategoryLinks, CategoryServiceCard } from "./CategoryCards";
import { CategoryFaq, CategoryOverview } from "./CategoryDetails";

/**
 * A service category page (/services/<category>/) from the Exprovia API:
 * Hero (dark) > overview of the category (white) > its services (soft, the
 * dark service cards, each leading to the single service page) > FAQ (white)
 * > other categories (soft) > call to action. The overview and FAQ text is
 * written per category in src/data/category-content.ts.
 * Styles: .pd-svd-* (service-detail.css), .pd-sp-* (service-page.css),
 * .pd-sol-* (solutions.css), .pd-cat-* (service-categories.css).
 */
export default function ServiceCategoryPage({
  category,
  others,
}: {
  category: ServiceCategory;
  others: ServiceCategory[];
}) {
  const { lead, accent } = splitAccent(category.name, 2);
  const count = category.services.length;

  return (
    <>
      <section className="hero-bg pd-svd-hero pd-cat-hero">
        <InViewFlag />
        <div className="pd-svd-hero__glow" aria-hidden="true" />
        <div className="pd-svd-hero__inner">
          <div className="pd-svd-hero__copy">
            <nav aria-label="Breadcrumb" className="pd-svd-crumbs">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/services/">Services</Link>
                </li>
                <li aria-current="page">{category.name}</li>
              </ol>
            </nav>

            <span className="pd-eyebrow pd-svd-hero__eyebrow">
              <span className="pd-eyebrow__dot" aria-hidden="true" />
              Service category
            </span>

            <h1 className="pd-svd-hero__title pd-sp-hero__title">
              {lead && <>{lead} </>}
              <span className="pd-svd-hero__accent">{accent}</span>
            </h1>

            {category.tagline && <p className="pd-cat-hero__tagline">{category.tagline}</p>}
            {category.description && <p className="pd-svd-hero__intro">{category.description}</p>}

            <div className="pd-svd-hero__actions">
              <Link href="/#contact" className="pd-btn">
                <span>Book a free consultation</span>
                <ButtonIcon />
              </Link>
              <Link href="#services" className="pd-btn pd-svd-ghost">
                <span>See the {count} services</span>
                <ButtonIcon direction="down" />
              </Link>
            </div>
          </div>

          <aside className="pd-svd-panel" aria-label={`${category.name} at a glance`}>
            {category.imageUrl && (
              <div className="pd-cat-hero__art">
                <ResponsiveImage src={category.imageUrl} alt="" sizes="(min-width: 1024px) 520px, 100vw" widths={[480, 800, 1200]} eager />
              </div>
            )}
            <div className="pd-svd-panel__top">
              <span className="pd-svd-panel__logo pd-sp-hero__mark">
                <span className="pd-svd-panel__orbit" aria-hidden="true" />
                <ApiIcon name={category.icon} className="size-7" />
              </span>
              <div className="min-w-0">
                <p className="pd-svd-panel__kicker">{count} services</p>
                <p className="pd-svd-panel__name">{category.name}</p>
              </div>
            </div>
            {category.tags.length > 0 && (
              <ul className="pd-sp-hero__highlights">
                {category.tags.slice(0, 6).map((tag) => (
                  <li key={tag}>
                    <span className="pd-svd-panel__check" aria-hidden="true">
                      <CheckIcon className="size-3.5" />
                    </span>
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </section>

      <CategoryOverview category={category} />

      <section id="services" className="pd-surface pd-surface--soft pd-services px-6 py-16 md:py-24 lg:py-32">
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow={category.name}
            title="Services in this"
            accent="category"
            description="Pick a service to see what it includes, how it is delivered and what it costs."
            className="mb-14 md:mb-20"
          />
          <SpotlightArea className="pd-svc-grid">
            {category.services.map((service, index) => (
              <CategoryServiceCard key={service.slug} service={service} index={index} />
            ))}
          </SpotlightArea>
        </div>
      </section>

      <CategoryFaq category={category} />

      <section className="pd-surface pd-surface--soft pd-sp-section">
        <div className="pd-sp-wrap">
          {others.length > 0 && (
            <>
              <div className="pd-sol-closing__head" data-reveal>
                <SectionHeading
                  align="left"
                  eyebrow="Keep exploring"
                  title="Other service"
                  accent="categories"
                  description="Everything else I build, grouped the same way."
                />
                <Link href="/services/" className="pd-btn pd-btn--dark max-md:hidden">
                  <span>All services</span>
                  <ButtonIcon />
                </Link>
              </div>
              <CategoryLinks categories={others} />
            </>
          )}

          <div className="pd-sol-cta" data-reveal>
            <div className="pd-sol-cta__glow" aria-hidden="true" />
            <div className="min-w-0">
              <h2 className="pd-sol-cta__title">Not sure which service you need?</h2>
              <p className="pd-sol-cta__text">
                Tell me what you want to achieve, and I will suggest the right mix of services with a clear plan and estimate.
              </p>
            </div>
            <Link href="/#contact" className="pd-btn pd-sol-cta__btn">
              <span>Start a project</span>
              <ButtonIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

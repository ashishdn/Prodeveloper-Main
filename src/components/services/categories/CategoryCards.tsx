import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SpotlightArea } from "@/components/Spotlight";
import { ApiIcon } from "@/components/services/page/ApiIcon";
import type { CategoryService, ServiceCategory } from "@/lib/exprovia-content";
import { stepNumber } from "@/lib/service-details";
import ResponsiveImage from "@/components/insights/ResponsiveImage";

/*
 * Service category and service cards from the Exprovia API, in the same dark
 * card as before (.pd-svc in services.css, six rows that line up with the
 * card beside it). Extra parts: .pd-cat-* in service-categories.css.
 * Hover never moves or resizes a card: only its ring, shadow and the cursor
 * spotlight change.
 */

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function StartLink() {
  return (
    <Link href="/#contact" className="pd-svc__link">
      Start a project
      <ArrowRight />
    </Link>
  );
}

/** Services listed on a category card, so every card keeps the same height; the category page lists them all. */
const LISTED = 5;

/** One category: what it covers, its topics and its services (the first LISTED; the count shows them all). */
export function CategoryCard({ category, index }: { category: ServiceCategory; index: number }) {
  const href = `/services/${category.slug}/`;
  return (
    <article className="service-item pd-svc pd-cat" data-spotlight>
      {category.imageUrl && (
        <ResponsiveImage
          className="pd-cat__art"
          src={category.imageUrl}
          alt=""
          sizes="(min-width: 1280px) 400px, (min-width: 768px) 46vw, 100vw"
          widths={[400, 640, 800, 1200]}
        />
      )}

      <div className="pd-svc__head">
        <span className="pd-svc__icon pd-cat__icon">
          <ApiIcon name={category.icon} />
        </span>
        <span className="pd-svc__num" aria-hidden="true">
          {stepNumber(index)}
        </span>
      </div>

      <h3 className="pd-svc__title">
        <Link href={href}>{category.name}</Link>
      </h3>
      <p className="pd-svc__summary">{category.summary || category.tagline}</p>

      {category.tags.length > 0 ? (
        <ul className="pd-cat__tags" aria-label="Topics">
          {category.tags.slice(0, 6).map((tag) => (
            <li key={tag} className="pd-cat__tag">
              {tag}
            </li>
          ))}
        </ul>
      ) : (
        <span aria-hidden="true" />
      )}

      <div className="pd-cat__list">
        <p className="pd-steps__title">
          Services · {category.services.length}
        </p>
        <ul>
          {category.services.slice(0, LISTED).map((service, serviceIndex) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}/`} className="pd-cat__svc">
                <span className="pd-cat__svc-num" aria-hidden="true">
                  {stepNumber(serviceIndex)}
                </span>
                <span className="pd-cat__svc-name">{service.title}</span>
                <ArrowRight />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="pd-svc__actions">
        <Link href={href} className="pd-btn pd-btn--sm" tabIndex={-1} aria-hidden="true">
          <span>Explore category</span>
          <ButtonIcon />
        </Link>
        <StartLink />
      </div>
    </article>
  );
}

/** One service of a category page. */
export function CategoryServiceCard({ service, index }: { service: CategoryService; index: number }) {
  const href = `/services/${service.slug}/`;
  return (
    <article className="service-item pd-svc pd-cat pd-cat--service" data-spotlight>
      <div className="pd-svc__head">
        <span className="pd-svc__icon pd-cat__icon">
          <ApiIcon name={service.icon} />
        </span>
        <span className="pd-svc__num" aria-hidden="true">
          {stepNumber(index)}
        </span>
      </div>

      <h3 className="pd-svc__title">
        <Link href={href}>{service.title}</Link>
      </h3>
      <p className="pd-svc__summary">{service.summary}</p>

      {service.points.length > 0 ? (
        <ul className="pd-cat__tags" aria-label="Highlights">
          {service.points.slice(0, 6).map((point) => (
            <li key={point} className="pd-cat__tag">
              {point}
            </li>
          ))}
        </ul>
      ) : (
        <span aria-hidden="true" />
      )}
      <span aria-hidden="true" />

      <div className="pd-svc__actions">
        <Link href={href} className="pd-btn pd-btn--sm" tabIndex={-1} aria-hidden="true">
          <span>Explore service</span>
          <ButtonIcon />
        </Link>
        <StartLink />
      </div>
    </article>
  );
}

/** Category cards, two per row (a single card sits centred). */
export function CategoryGrid({ categories }: { categories: ServiceCategory[] }) {
  return (
    <SpotlightArea className={`pd-svc-grid${categories.length === 1 ? " pd-svc-grid--single" : ""}`}>
      {categories.map((category, index) => (
        <CategoryCard key={category.slug} category={category} index={index} />
      ))}
    </SpotlightArea>
  );
}

/** Small link cards to other categories. */
export function CategoryLinks({ categories }: { categories: ServiceCategory[] }) {
  return (
    <SpotlightArea className="pd-sol-grid">
      {categories.map((category) => (
        <article key={category.slug} className="pd-sp-card pd-sol-card" data-spotlight>
          <div className="pd-sol-card__top">
            <span className="pd-sp-icon" aria-hidden="true">
              <ApiIcon name={category.icon} className="size-[22px]" />
            </span>
            <span className="pd-sol-card__badge">{category.services.length} services</span>
          </div>
          <h3 className="pd-sp-card__title">
            <Link href={`/services/${category.slug}/`} className="pd-sol-card__link">
              {category.name}
            </Link>
          </h3>
          {(category.tagline || category.summary) && (
            <p className="pd-sp-card__text">{category.tagline || category.summary}</p>
          )}
          <span className="pd-sol-card__more" aria-hidden="true">
            Explore category
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </article>
      ))}
    </SpotlightArea>
  );
}

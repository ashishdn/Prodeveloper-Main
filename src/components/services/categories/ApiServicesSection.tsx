import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceGridSkeletonCard } from "@/components/ServiceGridSkeleton";
import serviceData from "@/data/services.json";
import { findServiceCategories } from "@/lib/exprovia-api";
import { CategoryGrid } from "./CategoryCards";

type Props = {
  /** Home: only the featured categories (service-categories?featured=true). */
  featured?: boolean;
  viewAll?: { href: string; label: string };
};

function Frame({ viewAll, children }: Props & { children: React.ReactNode }) {
  return (
    <section id="services" className="pd-surface pd-surface--white pd-services px-6 py-16 md:py-24 lg:py-40">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={serviceData.badge}
          title={serviceData.heading.title}
          accent={serviceData.heading.outline}
          description={serviceData.description}
          className="mb-14 md:mb-20"
        />
        {children}
        {viewAll && (
          <div className="relative z-10 mt-14 text-center md:mt-20">
            <Link href={viewAll.href} className="pd-btn">
              <span>{viewAll.label}</span>
              <ButtonIcon />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * The service categories from the Exprovia API (home: the featured ones;
 * /services: all), each card leading to its category page and services.
 */
export default async function ApiServicesSection({ featured = false, viewAll }: Props) {
  const categories = await findServiceCategories(featured);
  return (
    <Frame viewAll={viewAll}>
      {categories.length ? (
        <CategoryGrid categories={categories} />
      ) : (
        <div className="pd-sol-empty">
          <p className="pd-sol-empty__title">Services could not be loaded</p>
          <p className="pd-sol-empty__text">Please try again in a moment, or get in touch and tell me what you need.</p>
        </div>
      )}
    </Frame>
  );
}

/** Same section with placeholder cards, while the categories load. */
export function ApiServicesSkeleton({ count = 2, viewAll }: Props & { count?: number }) {
  return (
    <Frame viewAll={viewAll}>
      <div className={`pd-svc-grid${count === 1 ? " pd-svc-grid--single" : ""}`} aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <ServiceGridSkeletonCard key={index} />
        ))}
      </div>
    </Frame>
  );
}

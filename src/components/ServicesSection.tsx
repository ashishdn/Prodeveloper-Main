import Link from "next/link";
import { ButtonIcon } from "./ButtonIcon";
import { SectionHeading } from "./SectionHeading";
import serviceData from "@/data/services.json";
import type { ServiceCardData } from "@/lib/service-card";
import CachedServiceCards, { type ServiceCardSource } from "./CachedServiceCards";
import ServiceGridList from "./ServiceGridList";

type ServicesSectionProps = {
  initialServices: ServiceCardData[];
  source: ServiceCardSource;
  useCachedData?: boolean;
  initialCount?: number;
  /** Home: the Full Stack card on its own full-width row. */
  featureFullStack?: boolean;
  viewAll?: {
    href: string;
    label: string;
  };
};

export default function ServicesSection({
  viewAll,
  initialServices,
  source,
  useCachedData = true,
  initialCount = 6,
  featureFullStack = false,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="pd-surface pd-surface--white pd-services px-6 py-16 md:py-24 lg:py-40"
    >

      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          eyebrow={serviceData.badge}
          title={serviceData.heading.title}
          accent={serviceData.heading.outline}
          description={serviceData.description}
          className="mb-14 md:mb-20"
        />

        {useCachedData ? <CachedServiceCards
          initialServices={initialServices}
          initialCount={initialCount}
          source={source}
          cardLinkLabel={serviceData.cardLinkLabel}
          useCachedData={useCachedData}
        /> : <ServiceGridList
          services={initialServices}
          initialCount={initialCount}
          cardLinkLabel={serviceData.cardLinkLabel}
          placeholderCount={initialServices.length ? 0 : initialCount}
          featureFullStack={featureFullStack}
        />}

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

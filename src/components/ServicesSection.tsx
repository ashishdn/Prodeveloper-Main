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
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative px-6 overflow-hidden py-16 md:py-24 lg:py-40"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--rgb-brand-dark)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--rgb-brand-dark)) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="absolute top-0 right-0 w-150 h-150 bg-brand-green/5 rounded-full blur-[120px]" />
      </div>

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[30%] h-[40%] bg-brand-dark/5 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[-5%] w-[25%] h-[35%] bg-brand-dark/5 rounded-full blur-[100px]" />
      </div>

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

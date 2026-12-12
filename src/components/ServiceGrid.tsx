import Link from "next/link";
import Image from "next/image";
import type { ServiceCardData } from "@/lib/service-card";

// Service card (home and /services). Hover never moves or resizes the card
// itself (that makes it flicker under a resting pointer): only its border,
// shadow and inner pieces change.
export function ServiceGrid({
  service,
  index,
  cardLinkLabel = "Explore Service",
}: {
  service: ServiceCardData;
  index: number;
  cardLinkLabel?: string;
}) {
  return (
    <Link
      href={service.href}
      className="service-item group relative flex flex-col rounded-[28px] border border-brand-border bg-white p-8 text-left shadow-[0_1px_2px_rgb(var(--rgb-black)/0.04),0_12px_32px_-24px_rgb(var(--rgb-brand-dark)/0.25)] transition-[border-color,box-shadow] duration-500 hover:border-brand-green/45 hover:shadow-[0_1px_2px_rgb(var(--rgb-black)/0.04),0_34px_60px_-30px_rgb(var(--rgb-brand-dark)/0.4)] focus-visible:border-brand-green/45 md:p-10"
    >
      <span
        className="pointer-events-none absolute top-7 right-9 text-6xl font-black tracking-tight text-slate-100 transition-colors duration-500 select-none group-hover:text-brand-green/15"
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="relative z-10 flex flex-1 flex-col">
        <div className="mb-8 flex size-16 items-center justify-center rounded-2xl border border-brand-border bg-brand-surface-soft transition-[background-color,border-color,box-shadow] duration-500 group-hover:border-brand-green group-hover:bg-white group-hover:shadow-[0_10px_24px_-14px_rgb(var(--rgb-brand-green)/0.6)]">
          {service.image && (
            <Image
              src={service.image}
              sizes="32px"
              alt=""
              width={32}
              height={32}
              loading="lazy"
              className="size-8 object-contain"
            />
          )}
        </div>
        <h3 className="mb-4 text-2xl font-black text-slate-900">
          {service.title}
        </h3>
        <p className="mb-10 leading-relaxed text-slate-600">
          {service.description}
        </p>
        <div className="mt-auto flex items-center gap-3 text-sm font-black text-slate-900 transition-colors duration-300 group-hover:text-brand-hover">
          <span className="tracking-widest uppercase">{cardLinkLabel}</span>
          <span className="h-0.5 w-8 origin-left bg-slate-200 transition-[background-color,transform] duration-500 group-hover:scale-x-150 group-hover:bg-brand-green" />
        </div>
      </div>
      {/* Accent bar, clipped to the rounded corners by its own layer. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
        <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-linear-to-r from-brand-green to-brand-light transition-transform duration-500 group-hover:scale-x-100" />
      </div>
    </Link>
  );
}

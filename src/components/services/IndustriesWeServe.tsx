import { Icon } from "@/components/icon";
import { SectionHeading } from "@/components/SectionHeading";

const industries = [
  { label: "E-commerce", icon: "shopping-cart" },
  { label: "Real Estate", icon: "building" },
  { label: "Software", icon: "code" },
  { label: "Health", icon: "heart" },
  { label: "Food & Drink", icon: "coffee" },
  { label: "Music", icon: "music" },
  { label: "Medical", icon: "user" },
  { label: "Pharma", icon: "flask" },
  { label: "Automotive", icon: "repeat" },
  { label: "Education", icon: "graduation-cap" },
  { label: "Travel", icon: "globe" },
  { label: "Entertainment", icon: "film" },
  { label: "Retail", icon: "store" },
  { label: "Business", icon: "briefcase" },
  { label: "Photo & Video", icon: "camera" },
  { label: "Startup", icon: "bolt" },
  { label: "Furniture", icon: "chair" },
  { label: "Finance", icon: "dollar-sign" },
] as const;

// Plain cards, not links. Hover only changes colours, nothing moves.
export default function IndustriesWeServe() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-dark px-6 py-20 text-white md:py-28 lg:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(var(--rgb-white)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--rgb-white)) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(91,160,112,0.16),transparent_68%)]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <SectionHeading
          tone="dark"
          eyebrow="Global Expertise"
          title="Industries I"
          accent="Serve"
          description="Empowering businesses across diverse sectors with specialized digital solutions and strategic innovation."
          className="mb-12 md:mb-16"
        />

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-6">
          {industries.map((industry) => (
            <li
              key={industry.label}
              className="group relative flex min-h-36 flex-col items-center justify-center rounded-[2rem] border border-white/10 bg-white/[0.045] px-3 py-6 text-center transition-colors duration-300 hover:border-brand-light/50 hover:bg-white/[0.08] md:min-h-40"
            >
              <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brand-light transition-colors duration-300 group-hover:bg-brand-light group-hover:text-brand-dark">
                <Icon name={industry.icon} className="h-6 w-6" />
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.08em] text-white sm:text-xs">
                {industry.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";

export type PageHeroStat = {
  /** Text, or a node such as a figure that streams in. */
  value: ReactNode;
  label: string;
};

export type PageHeroProps = {
  badge: string;
  title: ReactNode;
  highlight?: ReactNode;
  titleSuffix?: ReactNode;
  subtitle?: ReactNode;
  outline?: ReactNode;
  description: ReactNode;
  stats?: readonly PageHeroStat[];
  statsVariant?: "metrics" | "features";
  variant?: "default" | "service" | "showcase";
  badgePulse?: boolean;
  className?: string;
};

export default function PageHero({
  badge,
  title,
  highlight,
  titleSuffix,
  subtitle,
  outline,
  description,
  stats = [],
  statsVariant = "metrics",
  variant = "default",
  badgePulse = false,
  className = "",
}: PageHeroProps) {
  const isService = variant === "service";
  const isShowcase = variant === "showcase";
  const accent = typeof outline === "string" ? outline.replace(/\.$/, "") : outline;

  return (
    <section
      className={`pd_reveal hero-bg relative min-h-[50vh] lg:min-h-[60vh] flex items-center overflow-hidden pt-28 pb-16 ${className}`}
    >
      <div className="absolute top-0 right-0 w-125 h-125 bg-brand-light/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-75 h-75 bg-brand-light/5 rounded-full blur-[100px] -z-10" />

      <div className="pd-heading--dark max-w-7xl mx-auto px-6 lg:px-16 py-10 lg:py-16 w-full text-center">
        <span className="pd-eyebrow mb-7">
          <span
            className={`pd-eyebrow__dot${badgePulse ? " animate-pulse" : ""}`}
            aria-hidden="true"
          />
          {badge}
        </span>

        {isService ? (
          <div className="min-h-[1.2em] flex items-center justify-center mb-6">
            <h1 className="pd-page-title">
              {title}
            </h1>
          </div>
        ) : (
          <h1 className="pd-page-title mx-auto mb-6 max-w-4xl">
            {title}
            {highlight && (
              <>
                {" "}
                <span className="text-brand-light">{highlight}</span>
              </>
            )}
            {titleSuffix}{" "}
            {subtitle && <>{subtitle} </>}
            {accent && <span className="pd-accent">{accent}</span>}
          </h1>
        )}

        {isService ? (
          <div className="text-base md:text-lg text-white/65 max-w-2xl mx-auto leading-relaxed md:leading-7 mb-10">
            <p>{description}</p>
          </div>
        ) : (
          <p
            className={`text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-10 ${
              isShowcase ? "text-white/65" : "text-white/75 md:leading-7"
            }`}
          >
            {description}
          </p>
        )}

        {stats.length > 0 && (
          <div
            className={`grid grid-cols-2 md:grid-cols-4 gap-4 mx-auto border-t border-white/10 pt-10 ${
              statsVariant === "features"
                ? "max-w-5xl"
                : "md:gap-0 max-w-4xl"
            }`}
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center md:border-r border-white/5 last:border-0"
              >
                <h4
                  className={`text-3xl font-black text-brand-light${
                    isShowcase ? " uppercase tracking-tighter" : ""
                  }`}
                >
                  {stat.value}
                </h4>
                <p
                  className={`mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                    statsVariant === "features" ? "text-white/60" : "text-white/40"
                  }`}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

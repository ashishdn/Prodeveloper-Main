import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { BackToTop } from "./BackToTop";
import { ButtonIcon } from "./ButtonIcon";
import { SectionHeading } from "./SectionHeading";
import { SpotlightArea } from "./Spotlight";
import { ApiIcon } from "./services/page/ApiIcon";
import { RatingScore } from "./reviews/LiveRating";
import { plus, siteStats } from "@/data/site-stats";
import { findMenus } from "@/lib/exprovia-api";

type FooterLink = { label: string; href: string };
type FooterItem = FooterLink & { icon: string; note?: string };

const exploreLinks: FooterLink[] = [
  { label: "About Me", href: "/about-us/" },
  { label: "My Work", href: "/work/" },
  { label: "Case Studies", href: "/case-studies/" },
  { label: "Client Feedback", href: "/client-feedback/" },
  { label: "Insights", href: "/insights/" },
  { label: "FAQ", href: "/faq/" },
];

/**
 * Services and Solutions from the Exprovia API menus (the same data as the
 * header): the first service of each category, shown with the category's
 * icon and name, and the solution groups. Until they are in, or if the API
 * is down, only the overview links show.
 */
async function ApiColumns() {
  const { services, solutions } = await findMenus();
  const groups = services?.groups ?? [];
  const serviceItems: FooterItem[] = groups
    .filter((group) => group.links[0])
    .map((group) => ({ ...group.links[0], icon: group.icon, note: group.title }))
    .slice(0, 6);
  const solutionItems: FooterItem[] = (solutions?.groups ?? [])
    .map((group) => ({ label: group.title, href: group.href ?? group.links[0]?.href ?? "", icon: group.icon }))
    .filter((item) => item.href)
    .slice(0, 5);
  const total = groups.reduce((sum, group) => sum + group.links.length, 0);
  return (
    <ApiColumnsView
      services={serviceItems}
      solutions={solutionItems}
      serviceCount={total ? `${total} services` : undefined}
    />
  );
}

function ApiColumnsView({
  services = [],
  solutions = [],
  serviceCount,
}: {
  services?: FooterItem[];
  solutions?: FooterItem[];
  serviceCount?: string;
}) {
  return (
    <>
      <div className="pd-footer__col pd-footer__col--services">
        <FooterHeading title="Services" badge={serviceCount} />
        {services.length > 0 && (
          <SpotlightArea as="ul" className="pd-footer__svc-grid">
            {services.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="pd-footer__svc" data-spotlight>
                  <span className="pd-footer__svc-icon">
                    <ApiIcon name={item.icon} />
                  </span>
                  <span className="pd-footer__svc-text">
                    <span className="pd-footer__svc-name">{item.label}</span>
                    {item.note && <span className="pd-footer__svc-note">{item.note}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </SpotlightArea>
        )}
        <AllLink href="/services/" label="All services" />
      </div>
      <div className="pd-footer__col">
        <FooterHeading title="Solutions" />
        {solutions.length > 0 && (
          <ul className="pd-footer__links pd-footer__links--icons">
            {solutions.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="pd-footer__link pd-footer__link--icon">
                  <span className="pd-footer__link-icon">
                    <ApiIcon name={item.icon} />
                  </span>
                  <span>{item.label}</span>
                  <LinkArrow />
                </Link>
              </li>
            ))}
          </ul>
        )}
        <AllLink href="/solutions/" label="All solutions" />
      </div>
    </>
  );
}

function FooterHeading({ title, badge }: { title: string; badge?: string }) {
  return (
    <h3 className="pd-footer__heading">
      <span>{title}</span>
      {badge && <span className="pd-footer__badge">{badge}</span>}
    </h3>
  );
}

function AllLink({ href, label }: FooterLink) {
  return (
    <Link href={href} className="pd-footer__all">
      <span>{label}</span>
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </Link>
  );
}

function ExploreColumn() {
  return (
    <div className="pd-footer__col">
      <FooterHeading title="Explore" />
      <ul className="pd-footer__links">
        {exploreLinks.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="pd-footer__link">
              <span>{link.label}</span>
              <LinkArrow />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const trustPoints = [
  { value: <><RatingScore />/5</>, label: "average rating" },
  { value: plus(siteStats.clients), label: "global clients" },
  { value: "99%", label: "retention rate" },
];

function LinkArrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

export default function SiteFooter() {
  return (
    <footer className="pd-footer px-6">
      <div className="relative z-10 mx-auto max-w-7xl">
        <SpotlightArea className="pd-footer__cta-wrap pt-16 md:pt-24">
          <div className="pd-footer-cta" data-spotlight>
            <div>
              <SectionHeading
                align="left"
                tone="dark"
                as="h2"
                eyebrow="Project Inquiries"
                title="Let's Build"
                accent="Excellence"
                description="Ready to scale your digital presence? Choose your preferred way to start working together."
              />
              <ul className="pd-footer-cta__trust">
                {trustPoints.map((point) => (
                  <li key={point.label}>
                    <strong>{point.value}</strong> {point.label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pd-footer-cta__actions">
              <Link href="/work/" className="pd-btn">
                <span>View My Work</span>
                <ButtonIcon />
              </Link>
              <Link href="/client-feedback/" className="pd-btn pd-btn--light">
                <span>Client Feedback</span>
                <ButtonIcon />
              </Link>
            </div>
          </div>
        </SpotlightArea>

        <div className="pd-footer__main">
          <div className="pd-footer__brand">
            <Link href="/" className="pd-footer__logo" aria-label="Prodeveloper home">
              <Image
                width="1087"
                height="356"
                src="/assets/home/ProDeveloper-Photoroom-Photoroom-c922420e.png"
                alt=""
                sizes="220px"
                loading="lazy"
              />
            </Link>
            <p>
              A full-stack developer crafting fast, secure, and scalable digital
              experiences for modern businesses.
            </p>
            <div className="pd-footer__brand-row">
              <span className="pd-footer__status">
                <span className="pd-footer__status-dot" aria-hidden="true" />
                Open for new projects
              </span>
              <Link href="/#contact" className="pd-footer__start">
                <span>Start a project</span>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </div>
          </div>

          <nav className="pd-footer__columns" aria-label="Footer">
            <Suspense fallback={<ApiColumnsView />}>
              <ApiColumns />
            </Suspense>
            <ExploreColumn />
          </nav>
        </div>

        <div className="pd-footer__bottom">
          <p>© 2026 Nizam Uddin. Crafted with passion. All rights reserved.</p>
          <div className="pd-footer__legal">
            <Link href="/privacy-policy/">Privacy Policy</Link>
            <Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}

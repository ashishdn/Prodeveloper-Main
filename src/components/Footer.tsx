import Link from "next/link";
import Image from "next/image";
import { BackToTop } from "./BackToTop";
import { ButtonIcon } from "./ButtonIcon";
import { SectionHeading } from "./SectionHeading";
import { SpotlightArea } from "./Spotlight";

type FooterLink = { label: string; href: string };

const footerColumns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Services",
    links: [
      { label: "WordPress Development", href: "/services/wordpress-website-development/" },
      { label: "Shopify Development", href: "/services/shopify-website-development/" },
      { label: "Webflow Development", href: "/services/webflow-website-development/" },
      { label: "Wix Development", href: "/services/wix-website-development/" },
      { label: "Next.js Web Apps", href: "/services/full-stack-web-application-development-next-js/" },
      { label: "All Services", href: "/services/" },
    ],
  },
  {
    title: "Work",
    links: [
      { label: "Real Estate", href: "/work/?industry=real-estate" },
      { label: "House Rental", href: "/work/?industry=house-rental" },
      { label: "Digital Marketing", href: "/work/?industry=digital-marketing" },
      { label: "Ecommerce", href: "/work/?industry=ecommerce" },
      { label: "All Work", href: "/work/" },
    ],
  },
  {
    title: "Demo Showcase",
    links: [
      { label: "Ecommerce", href: "/demo-showcase/?filters=industry-type:ecommerce" },
      { label: "Business", href: "/demo-showcase/?filters=industry-type:business,agency" },
      { label: "Real Estate", href: "/demo-showcase/?filters=industry-type:real-state" },
      { label: "Rental", href: "/demo-showcase/?filters=industry-type:rental" },
      { label: "Speed Optimization", href: "/demo-showcase/?filters=functionality:speed-optimization" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Me", href: "/about-us/" },
      { label: "Client Feedback", href: "/client-feedback/" },
      { label: "Blog", href: "/blog/" },
      { label: "FAQ", href: "/faq/" },
    ],
  },
];

const trustPoints = [
  { value: "4.9/5", label: "average rating" },
  { value: "260+", label: "global clients" },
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
                loading="lazy"
              />
            </Link>
            <p>
              A full-stack developer crafting fast, secure, and scalable digital
              experiences for modern businesses.
            </p>
            <span className="pd-footer__status">
              <span className="pd-footer__status-dot" aria-hidden="true" />
              Open for new projects
            </span>
          </div>

          <nav className="pd-footer__columns" aria-label="Footer">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="pd-footer__heading">{column.title}</h3>
                <ul className="pd-footer__links">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="pd-footer__link">
                        <span>{link.label}</span>
                        <LinkArrow />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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

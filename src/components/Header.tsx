"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type Ref,
} from "react";
import branding from "../data/branding.json";
import { NavigationIcon } from "./navigation-icons";
import Image from "next/image";
import {
  MenuIcon,
  MobileServicesItem,
  ServicesMegaPanel,
} from "./ServicesMegaMenu";
import { ButtonIcon } from "./ButtonIcon";

const MEGA_MENU_ID = "services-mega-menu";
const MEGA_CLOSE_DELAY = 180;
// Hover intent: the pointer has to rest on Services briefly before the menu
// opens, so sweeping across the nav does not flash it open and shut.
const MEGA_OPEN_DELAY = 120;

type NavigationItem = { label: string; href: string; mega?: boolean };

const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Services", href: "/services/", mega: true },
  { label: "Project Showcase", href: "/project-showcase/" },
  { label: "Demo Showcase", href: "/demo-showcase/" },
  { label: "Blog", href: "/blog/" },
  { label: "FAQ", href: "/faq/" },
];

type MegaControls = {
  open: boolean;
  itemRef: Ref<HTMLLIElement>;
  toggleRef: Ref<HTMLButtonElement>;
  onPointerEnter: (event: PointerEvent) => void;
  onPointerLeave: (event: PointerEvent) => void;
  onToggle: () => void;
  onNavigate: () => void;
};

function NavigationList({
  pathname,
  mobile = false,
  onNavigate,
  mega,
}: {
  pathname: string;
  mobile?: boolean;
  onNavigate?: () => void;
  mega?: MegaControls;
}) {
  const active = (href: string) =>
    pathname.replace(/\/$/, "") === href.replace(/\/$/, "");

  return navigation.map(({ label, href, mega: hasMega }) => {
    const isActive = active(href);

    if (hasMega && mobile)
      return (
        <MobileServicesItem
          key={href}
          label={label}
          href={href}
          active={isActive}
          onNavigate={onNavigate}
        />
      );

    if (hasMega && mega)
      return (
        <li
          key={href}
          ref={mega.itemRef}
          className={`pd_has_mega ${isActive ? "current-menu-item" : ""} ${mega.open ? "is-open" : ""}`}
          onPointerEnter={mega.onPointerEnter}
          onPointerLeave={mega.onPointerLeave}
        >
          <Link
            href={href}
            onClick={mega.onNavigate}
            aria-current={isActive ? "page" : undefined}
          >
            {label}
          </Link>
          <button
            ref={mega.toggleRef}
            type="button"
            className="pd_mega_toggle"
            aria-expanded={mega.open}
            aria-controls={MEGA_MENU_ID}
            aria-label={mega.open ? "Hide services menu" : "Show services menu"}
            onClick={mega.onToggle}
          >
            <MenuIcon name="chevron" size={16} />
          </button>
        </li>
      );

    return (
      <li key={href} className={isActive ? "current-menu-item" : ""}>
        <Link
          href={href}
          onClick={mobile ? onNavigate : undefined}
          aria-current={isActive ? "page" : undefined}
        >
          {label}
        </Link>
      </li>
    );
  });
}

function ActiveNavigation({
  mobile = false,
  onNavigate,
  mega,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
  mega?: MegaControls;
}) {
  const pathname = usePathname();
  return (
    <NavigationList
      pathname={pathname}
      mobile={mobile}
      onNavigate={onNavigate}
      mega={mega}
    />
  );
}

export function SiteHeader() {
  const [headerState, setHeaderState] = useState("is-top");
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dock = useRef<HTMLElement>(null);
  const megaItem = useRef<HTMLLIElement>(null);
  const megaPanel = useRef<HTMLDivElement>(null);
  const megaToggle = useRef<HTMLButtonElement>(null);
  const megaTimer = useRef<number | undefined>(undefined);
  const megaPinned = useRef(false);
  const close = () => setMenuOpen(false);

  const cancelMegaClose = () => window.clearTimeout(megaTimer.current);
  const closeMega = () => {
    cancelMegaClose();
    setMegaOpen(false);
  };
  // Hover opens the menu for mouse users; touch and keyboard use the toggle.
  // A menu opened from the toggle is "pinned" and ignores the pointer leaving.
  const openMegaOnHover = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelMegaClose();
    if (megaOpen) return;
    megaTimer.current = window.setTimeout(
      () => setMegaOpen(true),
      MEGA_OPEN_DELAY,
    );
  };
  const closeMegaOnLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || megaPinned.current) return;
    // Also cancels an open that is still waiting on the hover delay.
    cancelMegaClose();
    if (!megaOpen) return;
    megaTimer.current = window.setTimeout(
      () => setMegaOpen(false),
      MEGA_CLOSE_DELAY,
    );
  };
  const toggleMega = () => {
    cancelMegaClose();
    // Clicking the toggle while hover has the menu open pins it open.
    if (megaOpen && !megaPinned.current) {
      megaPinned.current = true;
      return;
    }
    megaPinned.current = !megaOpen;
    setMegaOpen(!megaOpen);
  };
  const mega: MegaControls = {
    open: megaOpen,
    itemRef: megaItem,
    toggleRef: megaToggle,
    onPointerEnter: openMegaOnHover,
    onPointerLeave: closeMegaOnLeave,
    onToggle: toggleMega,
    onNavigate: closeMega,
  };

  useEffect(() => {
    const timer = megaTimer;
    return () => window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (!megaOpen) {
      megaPinned.current = false;
      return;
    }
    const inside = (node: EventTarget | null) =>
      node instanceof Node &&
      Boolean(
        megaItem.current?.contains(node) || megaPanel.current?.contains(node),
      );
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const hadFocus = inside(document.activeElement);
        setMegaOpen(false);
        if (hadFocus) megaToggle.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab") return;
      // The panel sits after the nav in the DOM, so keep Tab order natural:
      // toggle -> panel links -> the nav item after Services.
      const links =
        megaPanel.current?.querySelectorAll<HTMLElement>("a[href]");
      if (!links?.length) return;
      const first = links[0];
      const last = links[links.length - 1];
      const active = document.activeElement;
      if (!event.shiftKey && active === megaToggle.current) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        megaToggle.current?.focus();
      } else if (!event.shiftKey && active === last) {
        const next =
          megaItem.current?.nextElementSibling?.querySelector<HTMLElement>(
            "a[href], button",
          );
        if (next) {
          event.preventDefault();
          next.focus();
        }
      }
    };
    const outside = (event: Event) => {
      if (!inside(event.target)) setMegaOpen(false);
    };
    document.addEventListener("keydown", keyboard);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", keyboard);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [megaOpen]);

  useEffect(() => {
    // Runs on every scroll event: only touch React state when the value
    // actually changes, so scrolling never re-renders the header (and its
    // mega menu) frame after frame.
    let last: string | null = null;
    const update = () => {
      const next =
        window.innerWidth >= 1024
          ? window.scrollY > 50
            ? "pd_sticky"
            : "is-top"
          : "";
      if (next === last) return;
      last = next;
      setHeaderState(next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const viewport = window.visualViewport;
    const positionDock = () => {
      if (viewport && dock.current)
        dock.current.style.transform = `translateY(${-Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px)`;
    };
    viewport?.addEventListener("resize", positionDock);
    viewport?.addEventListener("scroll", positionDock);
    positionDock();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      viewport?.removeEventListener("resize", positionDock);
      viewport?.removeEventListener("scroll", positionDock);
    };
  }, []);

  useEffect(() => {
    document.dispatchEvent(new CustomEvent("site-menu", { detail: menuOpen }));
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const before = document.activeElement as HTMLElement | null;
    panel.current
      ?.querySelector<HTMLButtonElement>("button")
      ?.focus({ preventScroll: true });
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const focusable = panel.current?.querySelectorAll<HTMLElement>(
        "a[href],button:not([disabled])",
      );
      if (!focusable?.length) return;
      const first = focusable[0],
        last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", keyboard);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", keyboard);
      before?.focus({ preventScroll: true });
      document.dispatchEvent(new CustomEvent("site-menu", { detail: false }));
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100002 focus:bg-white focus:p-4 focus:text-brand-dark"
      >
        Skip to content
      </a>
      <div className="pd_wrapper">
        <header
          id="pd_header"
          className={`pd_header ${headerState} ${headerState === "pd_sticky" ? "is-solid" : ""}`}
        >
          <div className="pd_container">
            <div className="pd_logo">
              <Link
                href="/"
                aria-label="Prodeveloper2 home"
                className="pd_logo_link"
              >
                <Image
                  src={branding.logo}
                  width="1087"
                  height="356"
                  alt="Prodeveloper2"
                  className="pd_logo_main"
                />
                <Image
                  src={branding.logo}
                  width="1087"
                  height="356"
                  alt=""
                  aria-hidden="true"
                  className="pd_logo_alt"
                />
              </Link>
            </div>
            <nav className="pd_nav_desktop" aria-label="Main navigation">
              <ul id="menu-menu-1" className="navigation">
                <Suspense
                  fallback={<NavigationList pathname="" mega={mega} />}
                >
                  <ActiveNavigation mega={mega} />
                </Suspense>
              </ul>
            </nav>
            <div className="pd_right">
              <Link
                href="/client-feedback/"
                className="pd_btn_cta pd-btn pd-btn--sm"
              >
                <span>Client Feedback</span>
                <ButtonIcon />
              </Link>
              <button
                ref={trigger}
                type="button"
                id="pd_hamburger_icon"
                className="pd_mobile_toggle"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => {
                  closeMega();
                  setMenuOpen(true);
                }}
              >
                <span className="pd_bar pd_t" />
                <span className="pd_bar pd_m" />
                <span className="pd_bar pd_b" />
              </button>
            </div>
          </div>
          <ServicesMegaPanel
            id={MEGA_MENU_ID}
            open={megaOpen}
            panelRef={megaPanel}
            onPointerEnter={openMegaOnHover}
            onPointerLeave={closeMegaOnLeave}
            onNavigate={closeMega}
          />
        </header>
        <div
          ref={panel}
          id="mobile-menu"
          className={`pd_side_panel ${menuOpen ? "pd_open" : ""}`}
          role="dialog"
          aria-label="Navigation menu"
          aria-modal={menuOpen || undefined}
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          data-lenis-prevent
        >
          <div className="pd_side_inner">
            <div className="pd_side_top">
              <div className="pd_logo">
                <Link href="/" onClick={close}>
                  <Image
                    src={branding.logo}
                    alt="Prodeveloper2 home"
                    width="1087"
                    height="356"
                  />
                </Link>
              </div>
              <button
                type="button"
                className="pd_side_close"
                aria-label="Close menu"
                onClick={close}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <nav className="pd_side_nav" aria-label="Mobile navigation">
              <ul className="pd_side_links navigation">
                <Suspense
                  fallback={
                    <NavigationList
                      pathname=""
                      mobile
                      onNavigate={close}
                    />
                  }
                >
                  <ActiveNavigation mobile onNavigate={close} />
                </Suspense>
              </ul>
            </nav>
            <div className="mt-8">
              <Link
                href="/client-feedback/"
                onClick={close}
                className="pd-btn pd-btn--light w-full"
              >
                <span>Client Feedback</span>
                <ButtonIcon />
              </Link>
            </div>
          </div>
        </div>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close navigation overlay"
          className={`pd_overlay ${menuOpen ? "open" : ""}`}
          onClick={close}
        />
      </div>
      <nav
        ref={dock}
        id="bottom-mobile-menu"
        aria-label="Quick navigation"
        className="fixed bottom-0 left-0 w-full bg-brand-dark border-t border-white/5 lg:hidden z-9999 will-change-transform"
      >
        <div className="relative z-10 flex items-center justify-between py-5 px-4">
          {[
            ["Home", "/", "home"],
            ["Projects", "/project-showcase/", "grid"],
            ["Feedback", "/client-feedback/", "message-square"],
          ].map(([label, href, icon]) => (
            <Link
              key={href}
              href={href}
              className="flex-1 flex flex-col items-center gap-1.5 text-white/60 hover:text-brand-green transition-all"
            >
              <NavigationIcon name={icon} />
              <span className="text-[10px] font-black uppercase tracking-widest">
                {label}
              </span>
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex-1 flex flex-col items-center gap-1.5 text-white/60 hover:text-brand-green transition-all outline-none"
          >
            <NavigationIcon name="bars" />
            <span className="text-[10px] font-black uppercase tracking-widest">
              Menu
            </span>
          </button>
        </div>
        <div className="ios-mask-layer" />
      </nav>
    </>
  );
}

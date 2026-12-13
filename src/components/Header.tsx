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
import {
  servicesMenu,
  type MegaMenu,
  type MegaMenuKey,
} from "@/data/services-menu";
import { solutionsMenu } from "@/data/solutions-menu";

/** The built-in menus; the live ones from the Exprovia API replace them
 *  (see HeaderWithMenus.tsx). */
const FALLBACK_MENUS: Record<MegaMenuKey, MegaMenu> = {
  services: servicesMenu,
  solutions: solutionsMenu,
};
const MEGA_KEYS = Object.keys(FALLBACK_MENUS) as MegaMenuKey[];
export type HeaderMenus = Partial<Record<MegaMenuKey, MegaMenu>>;
const megaMenuId = (key: MegaMenuKey) => `${key}-mega-menu`;
const MEGA_CLOSE_DELAY = 180;
// Hover intent: the pointer has to rest on a menu item briefly before its
// panel opens, so sweeping across the nav does not flash it open and shut.
const MEGA_OPEN_DELAY = 120;

// An item without an href has no page of its own: its label opens the menu
// instead of navigating.
type NavigationItem = { label: string; href?: string; mega?: MegaMenuKey };

const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/", mega: "services" },
  { label: "Solutions", href: "/solutions/", mega: "solutions" },
  { label: "Work", href: "/work/" },
  { label: "Case Studies", href: "/case-studies/" },
  { label: "Insights", href: "/insights/" },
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
  menus,
  mobile = false,
  onNavigate,
  mega,
}: {
  pathname: string;
  menus: Record<MegaMenuKey, MegaMenu>;
  mobile?: boolean;
  onNavigate?: () => void;
  mega?: (key: MegaMenuKey) => MegaControls;
}) {
  // A section's own pages (/solutions/ecommerce-retail) keep its item lit.
  const active = (href?: string) => {
    if (href === undefined || href.includes("#")) return false;
    const path = pathname.replace(/\/$/, "");
    const target = href.replace(/\/$/, "");
    return path === target || (target !== "" && path.startsWith(`${target}/`));
  };

  return navigation.map(({ label, href, mega: menuKey }) => {
    const isActive = active(href);

    if (menuKey && mobile)
      return (
        <MobileServicesItem
          key={label}
          menu={menus[menuKey]}
          label={label}
          href={href}
          active={isActive}
          onNavigate={onNavigate}
        />
      );

    if (menuKey && mega) {
      const controls = mega(menuKey);
      const name = menus[menuKey].name;
      return (
        <li
          key={label}
          ref={controls.itemRef}
          className={`pd_nav_item pd_has_mega ${isActive ? "current-menu-item" : ""} ${controls.open ? "is-open" : ""}`}
          onPointerEnter={controls.onPointerEnter}
          onPointerLeave={controls.onPointerLeave}
        >
          {href ? (
            <>
              <Link
                href={href}
                className="pd_nav_link"
                onClick={controls.onNavigate}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
              </Link>
              <button
                ref={controls.toggleRef}
                type="button"
                className="pd_mega_toggle"
                aria-expanded={controls.open}
                aria-controls={megaMenuId(menuKey)}
                aria-label={
                  controls.open ? `Hide ${name} menu` : `Show ${name} menu`
                }
                onClick={controls.onToggle}
              >
                <MenuIcon name="chevron" size={16} />
              </button>
            </>
          ) : (
            <button
              ref={controls.toggleRef}
              type="button"
              className="pd_mega_trigger"
              aria-expanded={controls.open}
              aria-controls={megaMenuId(menuKey)}
              onClick={controls.onToggle}
            >
              {label}
              <span className="pd_mega_toggle" aria-hidden="true">
                <MenuIcon name="chevron" size={16} />
              </span>
            </button>
          )}
        </li>
      );
    }

    if (!href) return null;

    return (
      <li key={label} className={`pd_nav_item ${isActive ? "current-menu-item" : ""}`}>
        <Link
          href={href}
          className="pd_nav_link"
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
  menus,
  mobile = false,
  onNavigate,
  mega,
}: {
  menus: Record<MegaMenuKey, MegaMenu>;
  mobile?: boolean;
  onNavigate?: () => void;
  mega?: (key: MegaMenuKey) => MegaControls;
}) {
  const pathname = usePathname();
  return (
    <NavigationList
      pathname={pathname}
      menus={menus}
      mobile={mobile}
      onNavigate={onNavigate}
      mega={mega}
    />
  );
}

export function SiteHeader({ menus }: { menus?: HeaderMenus }) {
  const megaMenus: Record<MegaMenuKey, MegaMenu> = { ...FALLBACK_MENUS, ...menus };
  const [menuOpen, setMenuOpen] = useState(false);
  // Which mega menu (Services or Solutions) is open, if any.
  const [megaOpen, setMegaOpen] = useState<MegaMenuKey | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dock = useRef<HTMLElement>(null);
  const megaItems = useRef<Partial<Record<MegaMenuKey, HTMLLIElement | null>>>({});
  const megaPanels = useRef<Partial<Record<MegaMenuKey, HTMLDivElement | null>>>({});
  const megaToggles = useRef<
    Partial<Record<MegaMenuKey, HTMLButtonElement | null>>
  >({});
  const megaTimer = useRef<number | undefined>(undefined);
  const megaPinned = useRef(false);
  const close = () => setMenuOpen(false);

  const cancelMegaClose = () => window.clearTimeout(megaTimer.current);
  // Swap one open panel for the other without a cross-fade (see the
  // [data-mega-switch] rule in source-interactions.css).
  const switchMega = (key: MegaMenuKey) => {
    const header = document.getElementById("pd_header");
    header?.setAttribute("data-mega-switch", "");
    setMegaOpen(key);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => header?.removeAttribute("data-mega-switch")),
    );
  };
  const closeMega = () => {
    cancelMegaClose();
    setMegaOpen(null);
  };
  // Hover opens a menu for mouse users; touch and keyboard use the toggle.
  // A menu opened from the toggle is "pinned" and ignores the pointer leaving.
  const openMegaOnHover = (key: MegaMenuKey) => (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelMegaClose();
    if (megaOpen === key) return;
    // Moving from one open menu to the other switches straight away.
    if (megaOpen) {
      megaPinned.current = false;
      switchMega(key);
      return;
    }
    megaTimer.current = window.setTimeout(
      () => setMegaOpen(key),
      MEGA_OPEN_DELAY,
    );
  };
  const closeMegaOnLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || megaPinned.current) return;
    // Also cancels an open that is still waiting on the hover delay.
    cancelMegaClose();
    if (!megaOpen) return;
    megaTimer.current = window.setTimeout(
      () => setMegaOpen(null),
      MEGA_CLOSE_DELAY,
    );
  };
  const toggleMega = (key: MegaMenuKey) => {
    cancelMegaClose();
    if (megaOpen === key) {
      // Clicking the toggle while hover has the menu open pins it open.
      if (!megaPinned.current) megaPinned.current = true;
      else setMegaOpen(null);
      return;
    }
    megaPinned.current = true;
    if (megaOpen) switchMega(key);
    else setMegaOpen(key);
  };
  const mega = (key: MegaMenuKey): MegaControls => ({
    open: megaOpen === key,
    itemRef: (node) => {
      megaItems.current[key] = node;
    },
    toggleRef: (node) => {
      megaToggles.current[key] = node;
    },
    onPointerEnter: openMegaOnHover(key),
    onPointerLeave: closeMegaOnLeave,
    onToggle: () => toggleMega(key),
    onNavigate: closeMega,
  });

  useEffect(() => {
    const timer = megaTimer;
    return () => window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (!megaOpen) {
      megaPinned.current = false;
      return;
    }
    const item = megaItems.current[megaOpen];
    const megaPanel = megaPanels.current[megaOpen];
    const toggle = megaToggles.current[megaOpen];
    const inside = (node: EventTarget | null) =>
      node instanceof Node &&
      Boolean(item?.contains(node) || megaPanel?.contains(node));
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const hadFocus = inside(document.activeElement);
        setMegaOpen(null);
        if (hadFocus) toggle?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab") return;
      // The panel sits after the nav in the DOM, so keep Tab order natural:
      // toggle -> panel links -> the nav item after this one.
      const links = megaPanel?.querySelectorAll<HTMLElement>("a[href]");
      if (!links?.length) return;
      const first = links[0];
      const last = links[links.length - 1];
      const active = document.activeElement;
      if (!event.shiftKey && active === toggle) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        toggle?.focus();
      } else if (!event.shiftKey && active === last) {
        const next = item?.nextElementSibling?.querySelector<HTMLElement>(
          "a[href], button",
        );
        if (next) {
          event.preventDefault();
          next.focus();
        }
      }
    };
    const outside = (event: Event) => {
      if (!inside(event.target)) setMegaOpen(null);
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
    // The compact (sticky) header look is driven by <html data-header>,
    // which HEADER_STATE_SCRIPT (src/lib/header-state.ts, inlined by the
    // root layout) keeps up to date from
    // before the first paint, so a reload mid-page never flashes the
    // at-the-top header while the page hydrates.
    const viewport = window.visualViewport;
    const positionDock = () => {
      if (viewport && dock.current)
        dock.current.style.transform = `translateY(${-Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)}px)`;
    };
    viewport?.addEventListener("resize", positionDock);
    viewport?.addEventListener("scroll", positionDock);
    positionDock();
    return () => {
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
          className="pd_header"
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
                  sizes="180px"
                  className="pd_logo_img pd_logo_main"
                />
                <Image
                  src={branding.logo}
                  width="1087"
                  height="356"
                  alt=""
                  aria-hidden="true"
                  sizes="180px"
                  className="pd_logo_img pd_logo_alt"
                />
              </Link>
            </div>
            <nav className="pd_nav_desktop" aria-label="Main navigation">
              <ul id="menu-menu-1" className="navigation">
                <Suspense
                  fallback={<NavigationList pathname="" menus={megaMenus} mega={mega} />}
                >
                  <ActiveNavigation menus={megaMenus} mega={mega} />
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
          {MEGA_KEYS.map((key) => (
            <ServicesMegaPanel
              key={key}
              menu={megaMenus[key]}
              id={megaMenuId(key)}
              open={megaOpen === key}
              panelRef={(node) => {
                megaPanels.current[key] = node;
              }}
              onPointerEnter={openMegaOnHover(key)}
              onPointerLeave={closeMegaOnLeave}
              onNavigate={closeMega}
            />
          ))}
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
                    sizes="180px"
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
                      menus={megaMenus}
                      mobile
                      onNavigate={close}
                    />
                  }
                >
                  <ActiveNavigation menus={megaMenus} mobile onNavigate={close} />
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
            ["Work", "/work/", "grid"],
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

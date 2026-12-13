"use client";

import Link from "next/link";
import {
  useId,
  useState,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import type { MegaMenu, ServicesMenuIcon } from "@/data/services-menu";
import { ApiIcon } from "./services/page/ApiIcon";

const iconPaths: Record<ServicesMenuIcon | "chevron" | "arrow", ReactNode> = {
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </>
  ),
  layers: (
    <>
      <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </>
  ),
  cart: (
    <>
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </>
  ),
  plug: (
    <>
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
    </>
  ),
  code: (
    <>
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </>
  ),
  shield: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
};

export function MenuIcon({
  name,
  size = 18,
}: {
  name: keyof typeof iconPaths;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {iconPaths[name]}
    </svg>
  );
}

/** A menu group's icon: a built-in one, or an Exprovia API icon ("LuBot"). */
function GroupIcon({ name, size }: { name: string; size: number }) {
  return name in iconPaths ? (
    <MenuIcon name={name as keyof typeof iconPaths} size={size} />
  ) : (
    <ApiIcon name={name} width={size} height={size} strokeWidth={2} />
  );
}

/** Desktop mega menu panel, positioned under the floating header bar.
 *  Shared by the Services and Solutions menus (see src/data/*-menu.ts). */
export function ServicesMegaPanel({
  menu,
  id,
  open,
  panelRef,
  onPointerEnter,
  onPointerLeave,
  onNavigate,
}: {
  menu: MegaMenu;
  id: string;
  open: boolean;
  panelRef?: Ref<HTMLDivElement>;
  onPointerEnter: (event: PointerEvent) => void;
  onPointerLeave: (event: PointerEvent) => void;
  onNavigate: () => void;
}) {
  const headingId = useId();

  return (
    <div
      ref={panelRef}
      id={id}
      className={`pd_mega ${open ? "is-open" : ""}`}
      inert={!open}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      data-lenis-prevent
    >
      <div className="pd_mega_inner">
        <div className="pd_mega_groups">
          {menu.groups.map((group, index) => (
            <div key={group.title} className="pd_mega_group">
              <p className="pd_mega_head" id={`${headingId}-${index}`}>
                <span className="pd_mega_icon">
                  <GroupIcon name={group.icon} size={15} />
                </span>
                {group.href ? (
                  <Link href={group.href} className="pd_mega_head_link" onClick={onNavigate}>
                    {group.title}
                  </Link>
                ) : (
                  group.title
                )}
              </p>
              <ul aria-labelledby={`${headingId}-${index}`}>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="pd_mega_link"
                      onClick={onNavigate}
                    >
                      <span className="pd_mega_label">{link.label}</span>
                      <MenuIcon name="arrow" size={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Link
          href={menu.promo.href}
          className="pd_mega_promo"
          onClick={onNavigate}
        >
          <span className="pd_mega_badge">{menu.promo.badge}</span>
          <span className="pd_mega_promo_copy">
            <strong>{menu.promo.title}</strong>
            <span className="pd_mega_promo_text">
              {menu.promo.description}
            </span>
            <span className="pd_mega_promo_cta">
              {menu.promo.cta} <MenuIcon name="arrow" size={15} />
            </span>
          </span>
        </Link>
      </div>

      <div className="pd_mega_help">
        <p>{menu.help.text}</p>
        <span className="pd_mega_help_links">
          <Link href={menu.help.href} onClick={onNavigate}>
            {menu.help.cta}
          </Link>
          <Link href={menu.all.href} onClick={onNavigate} className="is-primary">
            {menu.all.label} <MenuIcon name="arrow" size={14} />
          </Link>
        </span>
      </div>
    </div>
  );
}

/** Mega-menu entry (Services, Solutions) for the mobile side panel, with an
 *  expandable list. Without an href the label itself toggles the list. */
export function MobileServicesItem({
  menu,
  label,
  href,
  active,
  onNavigate,
}: {
  menu: MegaMenu;
  label: string;
  href?: string;
  active: boolean;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <li
      className={`pd_side_has_sub ${active ? "current-menu-item" : ""} ${open ? "is-open" : ""}`}
    >
      <div className="pd_side_row">
        {href ? (
          <>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
            >
              {label}
            </Link>
            <button
              type="button"
              className="pd_side_sub_toggle"
              aria-expanded={open}
              aria-controls={listId}
              aria-label={open ? `Hide ${menu.name} list` : `Show ${menu.name} list`}
              onClick={() => setOpen((value) => !value)}
            >
              <MenuIcon name="chevron" size={20} />
            </button>
          </>
        ) : (
          <button
            type="button"
            className="pd_side_sub_label"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((value) => !value)}
          >
            <span>{label}</span>
            <span className="pd_side_sub_toggle" aria-hidden="true">
              <MenuIcon name="chevron" size={20} />
            </span>
          </button>
        )}
      </div>
      <div id={listId} className="pd_side_sub" inert={!open}>
        <div className="pd_side_sub_inner">
          {menu.groups.map((group) => (
            <div key={group.title} className="pd_side_group">
              <p className="pd_side_group_title">
                <GroupIcon name={group.icon} size={15} />
                {group.title}
              </p>
              <ul>
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} onClick={onNavigate}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </li>
  );
}

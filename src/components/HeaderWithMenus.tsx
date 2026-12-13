import { findMenus } from "@/lib/exprovia-api";
import { SiteHeader } from "./Header";

/**
 * The site header with its Services and Solutions mega menus from the
 * Exprovia API (cached, see src/lib/exprovia-api.ts). The API key stays on
 * the server: the header only receives the finished menus. A menu the API
 * cannot give keeps its built-in fallback (src/data/*-menu.ts).
 */
export default async function HeaderWithMenus() {
  return <SiteHeader menus={await findMenus()} />;
}

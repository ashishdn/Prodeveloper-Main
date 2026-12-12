import "server-only";

import demo from "@/data/demo/wordpress.json";

/*
 * Demo data mode.
 *
 * While USE_DEMO_DATA is not "false", every WordPress REST request made through
 * lib/wordpress.ts is answered from src/data/demo/wordpress.json (a snapshot of
 * the live API) instead of the network. Images live in /public/assets/demo.
 *
 * The responses imitate the WordPress REST API: query filters, search,
 * pagination and the X-WP-Total / X-WP-TotalPages headers, so every service,
 * API route and component keeps working unchanged.
 *
 * To load live data again set, in .env.local:
 *   USE_DEMO_DATA=false
 *   NEXT_BASE_URL=https://prodeveloper2.com/wp-json/wp/v2
 */

type Item = Record<string, unknown> & { id?: number; slug?: string; date?: string };

const data = demo as unknown as {
  services: Item[];
  featuredServiceSlugs: string[];
  projects: Item[];
  demos: Item[];
  featuredProjects: Item[];
  terms: Record<string, Item[]>;
  feedback: Item[];
  posts: Item[];
  categories: Item[];
};

function json(body: unknown, total?: number, totalPages?: number, status = 200) {
  const headers = new Headers({ "Content-Type": "application/json" });
  if (total !== undefined) headers.set("X-WP-Total", String(total));
  if (totalPages !== undefined) headers.set("X-WP-TotalPages", String(totalPages));
  return new Response(JSON.stringify(body), { status, headers });
}

/** WordPress-style pagination; a page past the end is a 400 error, like WordPress. */
function paginate(items: Item[], params: URLSearchParams, defaultPerPage = 10) {
  const perPage = Math.min(100, Math.max(1, Number(params.get("per_page")) || defaultPerPage));
  const page = Math.max(1, Math.floor(Number(params.get("page")) || 1));
  const total = items.length;
  const totalPages = Math.ceil(total / perPage);
  if (page > 1 && page > totalPages) {
    return json({ code: "rest_post_invalid_page_number", message: "The page number requested is larger than the number of pages available." }, total, totalPages, 400);
  }
  return json(items.slice((page - 1) * perPage, page * perPage), total, totalPages);
}

function text(value: unknown): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "rendered" in value) return String((value as { rendered: unknown }).rendered ?? "");
  return "";
}

function plain(html: string) {
  return html.replace(/<[^>]*>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").toLowerCase();
}

/** Every search word must appear somewhere in the item (title, excerpt, content, tags). */
function matchesSearch(item: Item, search: string | null) {
  const words = (search || "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const haystack = plain([text(item.title), text(item.excerpt), text(item.content), ...((item.tag_list as string[]) || [])].join(" "));
  return words.every(word => haystack.includes(word));
}

/** taxonomy[]=1&taxonomy[]=2 or taxonomy=1,2 -> OR inside a taxonomy, AND between taxonomies. */
function matchesTaxonomies(item: Item, params: URLSearchParams, taxonomies: string[]) {
  return taxonomies.every(taxonomy => {
    const values = [...params.getAll(`${taxonomy}[]`), ...params.getAll(taxonomy)]
      .flatMap(value => value.split(","))
      .map(Number)
      .filter(id => Number.isInteger(id) && id > 0);
    if (!values.length) return true;
    const ids = (item[taxonomy] as number[] | undefined) || [];
    return values.some(id => ids.includes(id));
  });
}

function byDate(items: Item[], order: string | null) {
  const sorted = [...items].sort((a, b) => String(b.date ?? "").localeCompare(String(a.date ?? "")));
  return order === "asc" ? sorted.reverse() : sorted;
}

function showcase(items: Item[], params: URLSearchParams, featured: Item[]) {
  if (params.has("project-categories")) return paginate(featured, params);
  const list = byDate(items, params.get("order")).filter(item =>
    matchesSearch(item, params.get("search")) && matchesTaxonomies(item, params, ["industry-type", "functionality"]));
  return paginate(list, params);
}

function posts(params: URLSearchParams) {
  let list = byDate(data.posts, params.get("order"));
  const slug = params.get("slug");
  if (slug) list = list.filter(post => post.slug === slug);
  const exclude = (params.get("exclude") || "").split(",").map(Number).filter(Boolean);
  if (exclude.length) list = list.filter(post => !exclude.includes(post.id as number));
  const before = params.get("before");
  const after = params.get("after");
  if (before) list = list.filter(post => String(post.date) < before);
  if (after) list = list.filter(post => String(post.date) > after);
  list = list.filter(post => matchesSearch(post, params.get("search")) && matchesTaxonomies(post, params, ["categories"]));
  return paginate(list, params);
}

/** Answer one WordPress REST URL from the demo snapshot. Unknown routes return 404. */
export function demoWordPressResponse(url: string): Response {
  const parsed = new URL(url);
  const params = parsed.searchParams;
  const match = parsed.pathname.match(/\/wp\/v2\/([^/]+)\/?$/);
  const route = match?.[1] ?? "";

  switch (route) {
    case "service":
      if (params.has("services-categories")) {
        const featured = data.featuredServiceSlugs
          .map(slug => data.services.find(service => service.slug === slug))
          .filter((service): service is Item => Boolean(service));
        return paginate(featured, params);
      }
      return paginate(data.services.filter(service => !params.get("slug") || service.slug === params.get("slug")), params);
    case "p-showcase":
      return showcase(data.projects, params, data.featuredProjects);
    case "d-showcase":
      return showcase(data.demos, params, []);
    case "industry-type":
    case "functionality":
    case "demo-tags":
      return paginate(data.terms[route] ?? [], params);
    case "c-feedback":
      return paginate(data.feedback, params);
    case "posts":
      return posts(params);
    case "categories":
      return paginate(data.categories.filter(category => params.get("hide_empty") !== "true" || Number(category.count) > 0), params);
    case "media":
      // Demo images are local files, so no media fallback lookups are needed.
      return json([], 0, 0);
    default:
      return json({ code: "rest_no_route", message: "No route was found matching the URL and request method." }, undefined, undefined, 404);
  }
}

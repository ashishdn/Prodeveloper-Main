import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { wordpressCachePolicy } from "@/lib/cache-policy";
import { plainText } from "@/lib/plain-text";
import { fetchWordPress, wordpressUrl, wordpressJson, WordPressError } from "@/lib/wordpress";
import { normalizeShowcaseQuery, showcasePageSize } from "@/lib/showcase-query";
import { getProjectSlug } from "@/lib/project-card";

export type ShowcaseKind = "projects" | "demos";
const showcaseEndpoint: Record<ShowcaseKind, string> = {
  projects: "p-showcase",
  demos: "d-showcase",
};

type ProjectTerm = { id: number; name: string; slug: string; taxonomy: string };
type ProjectMedia = {
  source_url?: string;
  media_details?: { width: number; height: number };
};

export type ProjectResponse = {
  id: number;
  slug?: string;
  date?: string;
  title: { rendered: string };
  link: string;
  "industry-type"?: number[];
  functionality?: number[];
  "demo-tags"?: number[];
  tag_list?: string[];
  /** Platform, size, theme and plugin names from the project's ACF lists (HTML entities encoded). */
  platform_list?: string[];
  size_list?: string[];
  theme_list?: string[];
  plugin_list?: string[];
  acf?: Record<string, unknown>;
  project_data?: {
    website_link?: { url?: string } | string | null;
    featured_image?: string | null;
  };
  _embedded?: {
    "wp:featuredmedia"?: ProjectMedia[];
    "wp:term"?: ProjectTerm[][];
  };
};

export type ShowcaseFilterOption = {
  id: number;
  label: string;
  slug: string;
  count: number | null;
};

export type ShowcaseFilterGroup = {
  taxonomy: "industry-type" | "functionality";
  name: string;
  options: ShowcaseFilterOption[];
};

export type ShowcaseFilterData = {
  groups: ShowcaseFilterGroup[];
  demoTagNames: Record<number, string>;
  countsAvailable?: boolean;
};

export type ProjectShowcaseResult = {
  projects: ProjectResponse[];
  total: number;
  totalPages: number;
  refreshedAt: number;
};

function parseFilterIds(filters: string) {
  const selected: { taxonomy: ShowcaseFilterGroup["taxonomy"]; id: number }[] = [];
  for (const entry of filters.split(";")) {
    const separator = entry.indexOf(":");
    if (separator < 0) continue;
    const taxonomy = entry.slice(0, separator);
    if (taxonomy !== "industry-type" && taxonomy !== "functionality") continue;
    for (const rawId of entry.slice(separator + 1).split(",")) {
      const id = Number(rawId);
      if (Number.isInteger(id) && id > 0) selected.push({ taxonomy, id });
    }
  }
  return selected;
}

type ShowcaseTaxonomyTerm = { id: number; name: string; slug: string };

async function getTaxonomyTerms(taxonomy: string): Promise<ShowcaseTaxonomyTerm[]> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("wp:showcase:projects:filters", "wp:showcase:demos:filters");
  const terms: ShowcaseTaxonomyTerm[] = [];
  // Only paginate taxonomy dictionaries, never the showcase post collection.
  for (let page = 1; page <= 20; page++) {
    const response = await fetchWordPress(wordpressUrl(taxonomy, new URLSearchParams({
      per_page: "100", page: String(page), hide_empty: "false", _fields: "id,name,slug",
    })));
    terms.push(...await response.json() as ShowcaseTaxonomyTerm[]);
    if (page >= Number(response.headers.get("X-WP-TotalPages") || 1)) return terms;
  }
  throw new Error("Taxonomy exceeds the supported dictionary size");
}

async function getScopedFilters(kind: ShowcaseKind): Promise<ShowcaseFilterData | null> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag(`wp:showcase:${kind}:filters`);
  const base = process.env.NEXT_BASE_URL?.replace(/\/$/, "");
  const endpoint = process.env.WORDPRESS_SHOWCASE_FILTERS_URL ||
    (base?.endsWith("/wp/v2") ? `${base.slice(0, -6)}/pro-developer/v1/showcase-filters` : "");
  if (!endpoint) return null;
  try {
    const url = new URL(endpoint);
    url.searchParams.set("kind", kind);
    const data = await wordpressJson<ShowcaseFilterData>(url.href);
    if (!Array.isArray(data.groups) || !data.groups.every(group =>
      ["industry-type", "functionality"].includes(group.taxonomy) && Array.isArray(group.options) &&
      group.options.every(option => Number.isInteger(option.id) && typeof option.label === "string" &&
        typeof option.slug === "string" && typeof option.count === "number" && option.count >= 0)
    )) throw new Error("Invalid scoped filter response");
    return { ...data, countsAvailable: true };
  } catch (error) {
    if (error instanceof WordPressError && error.status === 404) return null;
    throw error;
  }
}

export async function getShowcaseFilters(kind: ShowcaseKind): Promise<ShowcaseFilterData> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag(`wp:showcase:${kind}:filters`);
  const scoped = await getScopedFilters(kind);
  if (scoped) return scoped;
  const [industries, functionalities, demoTags] = await Promise.all([
    getTaxonomyTerms("industry-type"), getTaxonomyTerms("functionality"),
    kind === "demos" ? getTaxonomyTerms("demo-tags") : Promise.resolve([]),
  ]);
  // WP term.count can include other post types. Until the scoped endpoint is
  // installed, retain all filter controls and omit counts rather than inventing them.
  const options = (terms: ShowcaseTaxonomyTerm[]) => terms.map(term => ({
    id: term.id, label: plainText(term.name), slug: term.slug, count: null,
  })).sort((a, b) => a.label.localeCompare(b.label));
  return {
    countsAvailable: false,
    groups: [
      { taxonomy: "industry-type", name: kind === "demos" ? "Industry Type" : "Industry", options: options(industries) },
      { taxonomy: "functionality", name: "Functionality", options: options(functionalities) },
    ],
    demoTagNames: Object.fromEntries(demoTags.map(term => [term.id, plainText(term.name)])),
  };
}

async function fetchProjectPage(
  kind: ShowcaseKind,
  page: number,
  selected: { taxonomy: ShowcaseFilterGroup["taxonomy"]; id: number }[],
  search = "",
): Promise<ProjectShowcaseResult> {
  const params = new URLSearchParams({
    per_page: String(showcasePageSize),
    page: String(page),
    orderby: "date",
    order: "desc",
    _embed: "wp:featuredmedia",
    _fields: "id,title,link,industry-type,functionality,demo-tags,tag_list,project_data.featured_image,project_data.website_link,acf.website-link,_links,_embedded.wp:featuredmedia.source_url,_embedded.wp:featuredmedia.media_details.width,_embedded.wp:featuredmedia.media_details.height",
  });
  if (search) params.set("search", search);
  for (const filter of selected) params.append(`${filter.taxonomy}[]`, String(filter.id));

  const response = await fetchWordPress(
    wordpressUrl(showcaseEndpoint[kind], params),
  );
  const projects = (await response.json()) as ProjectResponse[];
  if (!Array.isArray(projects) || projects.length > showcasePageSize ||
    !projects.every(project => Number.isInteger(project.id) && typeof project.title?.rendered === "string")) {
    throw new Error("Invalid WordPress showcase response");
  }
  return {
    projects,
    refreshedAt: Date.now(),
    total: Number(response.headers.get("X-WP-Total") || projects.length),
    totalPages: Number(response.headers.get("X-WP-TotalPages") || 1),
  };
}

async function cachedShowcasePage(kind: ShowcaseKind, page: number, search: string, filters: string) {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag(`wp:showcase:${kind}`);
  return fetchProjectPage(kind, page, parseFilterIds(filters), search);
}

export async function getShowcaseResults(
  kind: ShowcaseKind, page = 1, search = "", filters = "",
): Promise<ProjectShowcaseResult> {
  const query = normalizeShowcaseQuery(search, filters);
  return cachedShowcasePage(kind, Math.min(10000, Math.max(1, Math.floor(page) || 1)), query.search, query.filters);
}

export async function getProjectShowcaseResults(
  page = 1,
  search = "",
  filters = "",
): Promise<ProjectShowcaseResult> {
  return getShowcaseResults("projects", page, search, filters);
}

export const featuredProjects = async (): Promise<ProjectResponse[]> => {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("wp:showcase:projects", "wp:home:featured-projects");

  const params = new URLSearchParams({
    "project-categories": "134",
    per_page: "4",
    _embed: "wp:featuredmedia",
    _fields: "id,slug,date,title,link,industry-type,functionality,project_data.featured_image,project_data.website_link,acf.website-link,tag_list,_links,_embedded.wp:featuredmedia.source_url,_embedded.wp:featuredmedia.media_details",
  });
  return wordpressJson<ProjectResponse[]>(wordpressUrl("p-showcase", params));
};

/* ---------- Case study pages (/work/[slug]) ---------- */

const listKeys = ["platform_list", "size_list", "theme_list", "plugin_list"] as const;

/** The ACF name lists that are present and hold strings (WordPress sends false when a list is empty). */
function listFields(project: ProjectResponse) {
  const lists: Partial<Pick<ProjectResponse, (typeof listKeys)[number]>> = {};
  for (const key of listKeys) {
    const value: unknown = project[key];
    if (Array.isArray(value)) {
      const names = value.filter((item): item is string => typeof item === "string" && item.trim() !== "");
      if (names.length) lists[key] = names;
    }
  }
  return lists;
}

/** Keeps only what the case study pages read, so the cached catalogue stays small. */
function compactProject(project: ProjectResponse): ProjectResponse {
  const media = project._embedded?.["wp:featuredmedia"]?.[0];
  const width = media?.media_details?.width;
  const height = media?.media_details?.height;
  const websiteLink = project.acf?.["website-link"];
  return {
    id: project.id,
    ...(project.slug ? { slug: project.slug } : {}),
    ...(project.date ? { date: project.date } : {}),
    title: { rendered: project.title.rendered },
    link: project.link,
    ...(project["industry-type"] ? { "industry-type": project["industry-type"] } : {}),
    ...(project.functionality ? { functionality: project.functionality } : {}),
    ...(project.tag_list ? { tag_list: project.tag_list } : {}),
    ...listFields(project),
    ...(websiteLink !== undefined ? { acf: { "website-link": websiteLink } } : {}),
    project_data: {
      website_link: project.project_data?.website_link ?? null,
      featured_image: project.project_data?.featured_image ?? null,
    },
    ...(media
      ? {
          _embedded: {
            "wp:featuredmedia": [
              {
                ...(media.source_url ? { source_url: media.source_url } : {}),
                ...(width && height ? { media_details: { width, height } } : {}),
              },
            ],
          },
        }
      : {}),
  };
}

/**
 * Every showcase project, newest first: the case study pages look projects up
 * by slug here (works for the live API and the demo snapshot alike) and use the
 * order for previous / next links. The home page's featured projects are added
 * when the listing does not already contain them, so each card has a page.
 */
async function getProjectCatalog(): Promise<ProjectResponse[]> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("wp:showcase:projects", "wp:home:featured-projects");
  const projects: ProjectResponse[] = [];
  for (let page = 1; page <= 20; page++) {
    const response = await fetchWordPress(wordpressUrl("p-showcase", new URLSearchParams({
      per_page: "100",
      page: String(page),
      orderby: "date",
      order: "desc",
      _embed: "wp:featuredmedia",
      _fields: "id,slug,date,title,link,industry-type,functionality,tag_list,platform_list,size_list,theme_list,plugin_list,project_data.featured_image,project_data.website_link,acf.website-link,_links,_embedded.wp:featuredmedia.source_url,_embedded.wp:featuredmedia.media_details.width,_embedded.wp:featuredmedia.media_details.height",
    })));
    const items = (await response.json()) as ProjectResponse[];
    if (!Array.isArray(items) || !items.every(item => Number.isInteger(item.id) && typeof item.title?.rendered === "string")) {
      throw new Error("Invalid WordPress showcase response");
    }
    projects.push(...items.map(compactProject));
    if (page >= Number(response.headers.get("X-WP-TotalPages") || 1)) break;
  }
  const featured = await featuredProjects().catch(() => [] as ProjectResponse[]);
  for (const project of Array.isArray(featured) ? featured : []) {
    if (Number.isInteger(project?.id) && !projects.some(item => item.id === project.id)) {
      projects.push(compactProject(project));
    }
  }
  return projects;
}

export type ProjectCaseStudyData = {
  project: ProjectResponse;
  /** Neighbours in the showcase order (wrapping around); null with a single project. */
  previous: ProjectResponse | null;
  next: ProjectResponse | null;
  /** Industry and functionality term names, from the showcase filter dictionaries. */
  industries: string[];
  functionalities: string[];
  /** Up to three other projects that share the most industries, platforms and features with this one. */
  related: ProjectResponse[];
};

/** Projects most like this one (shared industry and platform count double), best match first. */
function relatedProjects(project: ProjectResponse, catalog: ProjectResponse[], skip: (ProjectResponse | null)[]) {
  const shared = (a: unknown[] | undefined, b: unknown[] | undefined) =>
    (a ?? []).filter(item => (b ?? []).includes(item)).length;
  return catalog
    .filter(item => item.id !== project.id && !skip.some(other => other?.id === item.id))
    .map((item, order) => ({
      item,
      order,
      score:
        2 * shared(item["industry-type"], project["industry-type"]) +
        2 * shared(item.platform_list, project.platform_list) +
        shared(item.functionality, project.functionality),
    }))
    .filter(entry => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, 3)
    .map(entry => entry.item);
}

function readSlug(slug: string) {
  try {
    return decodeURIComponent(slug).trim().toLowerCase();
  } catch {
    return slug.trim().toLowerCase();
  }
}

/** Slugs of every project with a case study page (for generateStaticParams). */
export async function getProjectSlugs(): Promise<string[]> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("wp:showcase:projects", "wp:home:featured-projects");
  return [...new Set((await getProjectCatalog()).map(project => getProjectSlug(project)))];
}

/** One project for its case study page, or null when the slug is unknown. */
export async function getProjectBySlug(slug: string): Promise<ProjectCaseStudyData | null> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("wp:showcase:projects", "wp:home:featured-projects", "wp:showcase:projects:filters");
  const wanted = readSlug(slug);
  const catalog = await getProjectCatalog();
  const index = catalog.findIndex(project => getProjectSlug(project) === wanted);
  if (index < 0) return null;
  const project = catalog[index];

  // Term names are a nicety: the page still renders if the dictionaries fail.
  const filters = await getShowcaseFilters("projects").catch(() => null);
  const names = (taxonomy: ShowcaseFilterGroup["taxonomy"], ids: number[] | undefined) => {
    const options = filters?.groups.find(group => group.taxonomy === taxonomy)?.options ?? [];
    return (ids ?? [])
      .map(id => options.find(option => option.id === id)?.label)
      .filter((label): label is string => Boolean(label));
  };

  const many = catalog.length > 1;
  const previous = many ? catalog[(index - 1 + catalog.length) % catalog.length] : null;
  const next = many ? catalog[(index + 1) % catalog.length] : null;
  return {
    project,
    previous,
    next,
    industries: names("industry-type", project["industry-type"]),
    functionalities: names("functionality", project.functionality),
    related: relatedProjects(project, catalog, [previous, next]),
  };
}

/* ---------- Work page (/work) ---------- */

export type WorkTerm = { slug: string; label: string };

export type WorkItem = {
  project: ProjectResponse;
  industries: WorkTerm[];
  functionalities: string[];
};

/**
 * Every project with its industry and functionality names, newest first, for
 * the /work page. The catalogue is small, so the page filters and searches it
 * in the browser: by industry, and by name, industry, features or tech used.
 */
export async function getWorkCatalog(): Promise<WorkItem[]> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("wp:showcase:projects", "wp:home:featured-projects", "wp:showcase:projects:filters");
  const [catalog, filters] = await Promise.all([
    getProjectCatalog(),
    // Term names are a nicety: the page still lists projects without them.
    getShowcaseFilters("projects").catch(() => null),
  ]);
  const dictionary = (taxonomy: ShowcaseFilterGroup["taxonomy"]) =>
    new Map((filters?.groups.find(group => group.taxonomy === taxonomy)?.options ?? [])
      .map(option => [option.id, option]));
  const industries = dictionary("industry-type");
  const functionalities = dictionary("functionality");
  return catalog.map(project => ({
    project,
    industries: (project["industry-type"] ?? [])
      .map(id => industries.get(id))
      .filter((option): option is ShowcaseFilterOption => Boolean(option))
      .map(option => ({ slug: option.slug, label: option.label })),
    functionalities: (project.functionality ?? [])
      .map(id => functionalities.get(id)?.label)
      .filter((label): label is string => Boolean(label)),
  }));
}

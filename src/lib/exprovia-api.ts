import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { wordpressCachePolicy } from "@/lib/cache-policy";
import type { MegaMenu } from "@/data/services-menu";
import {
  toCaseStudy,
  toCaseStudyCards,
  toInsight,
  toInsightCards,
  summarizeReviews,
  toReviewSummary,
  toReviews,
  toServiceCategories,
  toServiceCategory,
  toServiceRefs,
  toServicesMenu,
  toSolutionGroups,
  toSolutionPage,
  toSolutionsMenu,
  type CaseStudy,
  type CaseStudyCard,
  type Insight,
  type InsightCard,
  type Review,
  type ReviewSummary,
  type ServiceCategory,
  type ServiceRef,
  type SolutionGroup,
  type SolutionPage,
} from "@/lib/exprovia-content";
import {
  toRelatedServices,
  toServicePage,
  type RelatedService,
  type ServicePage,
} from "@/lib/service-page";

/**
 * Exprovia public API (server only). BACKEND_API_URL and SITE_API_KEY come
 * from .env.local; the key is sent as the x-site-key header and never reaches
 * the browser.
 */

class ExproviaApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message);
  }
}

const SLUG = /^[a-z0-9-]{1,200}$/;

function configured() {
  const base = process.env.BACKEND_API_URL?.replace(/\/$/, "");
  const key = process.env.SITE_API_KEY;
  return base && key ? { base, key } : null;
}

/** The `data` of a response, or null for 404. Throws on other failures. */
async function getData(path: string): Promise<unknown> {
  const config = configured();
  if (!config) return null;
  const response = await fetch(`${config.base}/${path}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
    headers: { Accept: "application/json", "x-site-key": config.key },
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new ExproviaApiError(`Exprovia API ${path} failed`, response.status);
  const body: unknown = await response.json();
  return body && typeof body === "object" ? (body as { data?: unknown }).data ?? null : null;
}

/**
 * The service page for `slug`, or null when the API has no such page (or is
 * not configured). An API failure throws, so it is not cached; callers fall
 * back to the WordPress service page.
 */
export async function getServicePage(slug: string): Promise<ServicePage | null> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:service-pages", `api:service-page:${slug}`);
  if (!SLUG.test(slug)) return null;
  return toServicePage(await getData(`service-pages/${slug}`));
}

/** The other services in the same API category as `slug`. */
export async function getRelatedServices(slug: string): Promise<RelatedService[]> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:service-categories");
  return toRelatedServices(await getData("service-categories"), slug);
}

/** getServicePage, with any API failure treated as "no API page". */
export async function findServicePage(slug: string): Promise<ServicePage | null> {
  try {
    return await getServicePage(slug);
  } catch (error) {
    console.error("[exprovia-api] service page unavailable:", slug, error instanceof Error ? error.message : error);
    return null;
  }
}

export async function findRelatedServices(slug: string): Promise<RelatedService[]> {
  try {
    return await getRelatedServices(slug);
  } catch {
    return [];
  }
}

/** Logs an API failure and returns the fallback, so a page still renders. */
async function safely<T>(label: string, load: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await load();
  } catch (error) {
    console.error(`[exprovia-api] ${label} unavailable:`, error instanceof Error ? error.message : error);
    return fallback;
  }
}

// ---------- Service categories ----------

/** Every category with its services (featured: only the featured ones). */
export async function getServiceCategories(featured = false): Promise<ServiceCategory[]> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:service-categories");
  return toServiceCategories(await getData(featured ? "service-categories?featured=true" : "service-categories"));
}

export async function getServiceCategory(slug: string): Promise<ServiceCategory | null> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:service-categories", `api:service-category:${slug}`);
  if (!SLUG.test(slug)) return null;
  return toServiceCategory(await getData(`service-categories/${slug}`));
}

export async function findServiceCategories(featured = false): Promise<ServiceCategory[]> {
  return safely(featured ? "featured service categories" : "service categories", () => getServiceCategories(featured), []);
}

export async function findServiceCategory(slug: string): Promise<ServiceCategory | null> {
  return safely(`service category ${slug}`, () => getServiceCategory(slug), null);
}

// ---------- Header menus ----------

async function getServiceCategoriesMenu(): Promise<unknown> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:menus", "api:service-categories-menu");
  return getData("service-categories/menu");
}

async function getSolutionsMenuData(): Promise<unknown> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:menus", "api:solutions-menu");
  return getData("solutions/menu");
}

/** The live Services and Solutions mega menus; a menu the API cannot give is
 *  left out, and the header keeps its built-in fallback for it. */
export async function findMenus(): Promise<{ services?: MegaMenu; solutions?: MegaMenu }> {
  const categories = await findServiceCategories();
  const icons = Object.fromEntries(categories.map((category) => [category.slug, category.icon]));
  const [services, solutions] = await Promise.all([
    safely("services menu", async () => toServicesMenu(await getServiceCategoriesMenu(), icons), null),
    safely("solutions menu", async () => toSolutionsMenu(await getSolutionsMenuData()), null),
  ]);
  return { ...(services ? { services } : {}), ...(solutions ? { solutions } : {}) };
}

/** Every API service with a page, with its name and category. */
export async function findServiceRefs(): Promise<ServiceRef[]> {
  return safely("service list", async () => toServiceRefs(await getServiceCategoriesMenu()), []);
}

// ---------- Solutions ----------

export async function getSolutionGroups(): Promise<SolutionGroup[]> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:solutions");
  return toSolutionGroups(await getData("solutions"));
}

export async function getSolutionPage(slug: string): Promise<SolutionPage | null> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:solutions", `api:solution:${slug}`);
  if (!SLUG.test(slug)) return null;
  return toSolutionPage(await getData(`solutions/${slug}`));
}

export async function findSolutionGroups(): Promise<SolutionGroup[]> {
  return safely("solutions", getSolutionGroups, []);
}

export async function findSolutionPage(slug: string): Promise<SolutionPage | null> {
  return safely(`solution ${slug}`, () => getSolutionPage(slug), null);
}

// ---------- Insights ----------

export async function getInsights(): Promise<InsightCard[]> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:insights");
  return toInsightCards(await getData("insights"));
}

export async function getInsight(slug: string): Promise<Insight | null> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:insights", `api:insight:${slug}`);
  if (!SLUG.test(slug)) return null;
  return toInsight(await getData(`insights/${slug}`));
}

/** The insights list, or null when the API could not be reached. */
export async function findInsights(): Promise<InsightCard[] | null> {
  return safely("insights", getInsights, null);
}

export async function findInsight(slug: string): Promise<Insight | null> {
  return safely(`insight ${slug}`, () => getInsight(slug), null);
}

// ---------- Case studies ----------

export async function getCaseStudies(): Promise<CaseStudyCard[]> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:case-studies");
  return toCaseStudyCards(await getData("case-studies"));
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("api:case-studies", `api:case-study:${slug}`);
  if (!SLUG.test(slug)) return null;
  return toCaseStudy(await getData(`case-studies/${slug}`));
}

/** The case studies list, or null when the API could not be reached. */
export async function findCaseStudies(): Promise<CaseStudyCard[] | null> {
  return safely("case studies", getCaseStudies, null);
}

export async function findCaseStudy(slug: string): Promise<CaseStudy | null> {
  return safely(`case study ${slug}`, () => getCaseStudy(slug), null);
}

/**
 * Cards completed from each case study (industry, delivery time, demo flag),
 * which the list endpoint leaves out. Each detail is
 * cached, so this costs one request per study only on a cold cache.
 */
export async function findCaseStudyCardsDetailed(
  cards?: CaseStudyCard[] | null,
): Promise<CaseStudyCard[] | null> {
  const list = cards === undefined ? await findCaseStudies() : cards;
  if (!list) return null;
  const details = await Promise.all(list.map((card) => findCaseStudy(card.slug)));
  return list.map((card, index) => {
    const detail = details[index];
    if (!detail) return card;
    return {
      ...card,
      industry: card.industry || detail.industry,
      duration: card.duration || detail.duration,
      demo: card.demo || detail.demo,
      metrics: card.metrics.length ? card.metrics : detail.metrics,
    };
  });
}

// ---------- Reviews ----------
// All three share the "reviews" cache tag: the dashboard invalidates it
// (POST /api/revalidate) whenever a review changes.

export async function getReviews(): Promise<Review[]> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("reviews");
  return toReviews(await getData("reviews"));
}

export async function getFeaturedReviews(): Promise<Review[]> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("reviews");
  return toReviews(await getData("reviews/featured")).slice(0, 6);
}

/**
 * The rating summary, worked out from every live review (the same list the
 * reviews page shows), so the score and count always match the reviews.
 * Falls back to the API's own reviews/summary when the list is unavailable.
 */
export async function getReviewSummary(): Promise<ReviewSummary | null> {
  "use cache";
  cacheLife(wordpressCachePolicy);
  cacheTag("reviews");
  const reviews = await getReviews().catch(() => []);
  return summarizeReviews(reviews) ?? toReviewSummary(await getData("reviews/summary"));
}

/**
 * Reviews for the reviews page, or null when the API failed (401 no key,
 * 403 wrong key / site off, ...). A missing endpoint (404) gives [].
 * Either way the page hides the section instead of breaking.
 */
export async function findReviews(): Promise<Review[] | null> {
  return safely("reviews", getReviews, null);
}

/** Featured reviews (at most 6); [] on any failure, which hides the section. */
export async function findFeaturedReviews(): Promise<Review[]> {
  return safely("featured reviews", getFeaturedReviews, []);
}

export async function findReviewSummary(): Promise<ReviewSummary | null> {
  return safely("review summary", getReviewSummary, null);
}

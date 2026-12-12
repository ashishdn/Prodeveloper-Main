"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getFeedbackPage,
  type FeedbackPageResult,
} from "@/services/feedback";
import { feedbackPageSize } from "@/lib/feedback";
import {
  readBrowserDataCache,
  writeBrowserDataCache,
} from "@/lib/use-browser-data-cache";
import FeedbackCard from "@/components/home/FeedbackCard";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import RatingSummary from "@/components/home/RatingSummary";
import FeedbackSkeleton, { FeedbackCardSkeleton } from "@/components/home/FeedbackSkeleton";

type CachedFeedbackCatalog = FeedbackPageResult & { loadedPages: number };

function pageCacheKey(page: number) {
  return `client-feedback-page-${page}-v3`;
}

function isFeedbackPage(data: unknown): data is FeedbackPageResult {
  if (!data || typeof data !== "object") return false;
  const page = data as FeedbackPageResult;
  return Number.isInteger(page.page) && page.page > 0 && Number.isInteger(page.total) && page.total >= 0 &&
    Number.isInteger(page.totalPages) && page.totalPages >= 0 && Array.isArray(page.items) &&
    page.items.every(item => Number.isInteger(item.id) && typeof item.title?.rendered === "string" &&
      typeof item.content?.rendered === "string");
}

export default function ClientFeedbackGallery({
  initialData,
}: {
  initialData: FeedbackPageResult;
}) {
  const [catalog, setCatalog] = useState<CachedFeedbackCatalog>({
    ...initialData,
    loadedPages: initialData.items.length ? 1 : 0,
  });
  const catalogRef = useRef(catalog);
  const pageRequestsRef = useRef(new Map<number, Promise<FeedbackPageResult>>());
  const loadingMoreRef = useRef(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const commitCatalog = useCallback((next: CachedFeedbackCatalog) => {
    catalogRef.current = next;
    setCatalog(next);
  }, []);

  const requestPage = useCallback((page: number) => {
    const pending = pageRequestsRef.current.get(page);
    if (pending) return pending;

    const request = getFeedbackPage(page)
      .then((pageData) => {
        writeBrowserDataCache(pageCacheKey(page), pageData);
        return pageData;
      })
      .finally(() => pageRequestsRef.current.delete(page));
    pageRequestsRef.current.set(page, request);
    return request;
  }, []);

  useEffect(() => {
    if (initialData.items.length) {
      writeBrowserDataCache(pageCacheKey(1), initialData);
      return;
    }
    const cached = readBrowserDataCache<unknown>(pageCacheKey(1));
    if (cached && isFeedbackPage(cached.data)) {
      queueMicrotask(() => commitCatalog({ ...cached.data as FeedbackPageResult, loadedPages: 1 }));
      return;
    }
    void requestPage(1).then(pageData => {
      commitCatalog({ ...pageData, loadedPages: 1 });
    }).catch(() => setError("Client feedback could not be loaded. Please try again."));
  }, [commitCatalog, initialData, requestPage]);

  useEffect(() => {
    const nextPage = catalog.loadedPages + 1;
    if (nextPage > catalog.totalPages) return;

    const cachedPage = readBrowserDataCache<FeedbackPageResult>(pageCacheKey(nextPage));
    if (cachedPage && isFeedbackPage(cachedPage.data)) return;

    // Warm the next page before the user presses Load More.
    void requestPage(nextPage).catch(() => {});
  }, [catalog.loadedPages, catalog.totalPages, requestPage]);

  const applyPage = useCallback(
    (pageData: FeedbackPageResult) => {
      const current = catalogRef.current;
      const start = (pageData.page - 1) * feedbackPageSize;
      const end = start + pageData.items.length;
      const items = [
        ...current.items.slice(0, start),
        ...pageData.items,
        ...current.items.slice(end),
      ];

      commitCatalog({
        ...current,
        items,
        page: pageData.page,
        total: pageData.total,
        totalPages: pageData.totalPages,
        loadedPages: Math.max(current.loadedPages, pageData.page),
      });
    },
    [commitCatalog],
  );

  const loadMore = async () => {
    const nextPage = catalogRef.current.loadedPages + 1;
    if (loadingMoreRef.current || nextPage > catalogRef.current.totalPages) return;

    setError("");
    const cachedPage = readBrowserDataCache<FeedbackPageResult>(pageCacheKey(nextPage));
    if (cachedPage && isFeedbackPage(cachedPage.data)) {
      applyPage(cachedPage.data);
      return;
    }

    loadingMoreRef.current = true;
    setLoadingMore(true);
    try {
      const freshPage = await requestPage(nextPage);
      applyPage(freshPage);
    } catch {
      setError("More feedback could not be loaded. Please try again.");
    } finally {
      loadingMoreRef.current = false;
      setLoadingMore(false);
    }
  };

  const avatars = catalog.items
    .map((item) => item._embedded?.["wp:featuredmedia"]?.[0]?.source_url)
    .filter((src): src is string => Boolean(src));

  return (
    <section className="pd-reviews px-6 py-20 md:py-28 lg:py-32">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col items-start justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
          <SectionHeading
            align="left"
            eyebrow="Testimonials"
            title="Loved by"
            accent="Clients"
            description="Every review below comes from a real project, from quick fixes to full website builds."
          />

          <RatingSummary
            average="4.9"
            title="Average client rating"
            meta={catalog.total ? `Based on ${catalog.total.toLocaleString()}+ reviews` : "Based on verified reviews"}
            avatars={avatars}
          />
        </div>

        {catalog.items.length === 0 ? (
          <FeedbackSkeleton count={feedbackPageSize} />
        ) : (
          <SpotlightArea id="feedback-grid" className="pd-review-grid">
            {catalog.items.map((feedback, index) => (
              <FeedbackCard
                key={feedback.id}
                feedback={feedback}
                index={index}
                defaultRating={5}
              />
            ))}
            {loadingMore &&
              Array.from(
                {
                  length: Math.min(
                    feedbackPageSize,
                    Math.max(0, catalog.total - catalog.items.length),
                  ),
                },
                (_, index) => (
                  <FeedbackCardSkeleton key={`feedback-loading-${index}`} />
                ),
              )}
          </SpotlightArea>
        )}

        {error && (
          <p role="alert" className="mt-8 text-center text-sm text-slate-500">
            {error}
          </p>
        )}

        {catalog.loadedPages < catalog.totalPages && (
          <div className="mt-16 text-center">
            <button
              type="button"
              onClick={() => void loadMore()}
              disabled={loadingMore}
              className="pd-btn"
            >
              <span>{loadingMore ? "Loading Stories..." : "Load More Stories"}</span>
              <ButtonIcon direction="down" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

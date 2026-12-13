"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; text: string };

/**
 * "On this page": the article's main headings. The heading being read is
 * marked (aria-current), and a bar shows how far through the article you are.
 */
export default function InsightToc({ items, articleId }: { items: TocItem[]; articleId: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));
    const article = document.getElementById(articleId);
    let frame = 0;

    const update = () => {
      frame = 0;
      // The current section is the last heading above the reading line.
      const line = window.innerHeight * 0.3;
      let current = headings[0]?.id ?? "";
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= line) current = heading.id;
        else break;
      }
      setActive(current);
      if (article) {
        const rect = article.getBoundingClientRect();
        const total = rect.height - window.innerHeight * 0.6;
        setProgress(total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1);
      }
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items, articleId]);

  return (
    <nav className="pd-ins-toc" aria-label="On this page">
      <p className="pd-ins-toc__title">
        On this page
        <span className="pd-ins-toc__pct" aria-hidden="true">
          {Math.round(progress * 100)}%
        </span>
      </p>
      <span className="pd-ins-toc__bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </span>
      <ol className="pd-ins-toc__list">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="pd-ins-toc__link"
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

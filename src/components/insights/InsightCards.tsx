import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import type { InsightCard } from "@/lib/exprovia-content";
import InsightExplorer from "./InsightExplorer";

/**
 * The insights listing (white): the newest article, topic filters, search
 * and the article grid, or a short note when nothing is published yet (or
 * the list could not be loaded).
 * Styles: src/styles/sections/insights.css
 */
export default function InsightCards({ insights }: { insights: InsightCard[] | null }) {
  return (
    <section className="pd-surface pd-surface--white pd-sp-section pd-ins-index">
      <div className="pd-sp-wrap">
        {insights && insights.length > 0 ? (
          <InsightExplorer insights={insights} />
        ) : (
          <div className="pd-sol-empty" data-reveal>
            <p className="pd-sol-empty__title">
              {insights ? "No articles published yet" : "Articles could not be loaded"}
            </p>
            <p className="pd-sol-empty__text">
              {insights
                ? "New articles will appear here as soon as they are published. Until then, my work shows what I build."
                : "Please try again in a moment. Until then, my work shows what I build."}
            </p>
            <div className="pd-sol-empty__actions">
              <Link href="/work/" className="pd-btn pd-btn--dark">
                <span>See my work</span>
                <ButtonIcon />
              </Link>
              <Link href="/#contact" className="pd-btn">
                <span>Ask a question</span>
                <ButtonIcon />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

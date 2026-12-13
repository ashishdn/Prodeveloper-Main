import SpFaq from "@/components/services/page/SpFaq";
import type { JumpLink } from "@/components/services/page/SpHero";
import type { ServiceRef, SolutionCard, SolutionPage } from "@/lib/exprovia-content";
import SolutionHero from "./SolutionHero";
import {
  SolutionCapabilities,
  SolutionChallenges,
  SolutionClosing,
  SolutionProcess,
  SolutionResults,
  SolutionServices,
} from "./SolutionSections";

/**
 * A single solution page from the Exprovia API (one layout for every
 * solution). Section order and background rhythm, top to bottom:
 * Hero (dark) > Challenges (white) > What we build (soft) > Process (white)
 * > Results (dark) > Services involved (white) > FAQ (soft)
 * > Related + call to action (white). Contact calls lead to the home page form.
 * Empty sections are left out.
 */
export default function SolutionPageView({
  page,
  groupLabel,
  services,
  related,
}: {
  page: SolutionPage;
  groupLabel?: string;
  services: ServiceRef[];
  related: SolutionCard[];
}) {
  const jump: JumpLink[] = [
    page.challenges.items.length && { href: "#challenges", label: page.challenges.eyebrow || "Challenges" },
    page.capabilities.items.length && { href: "#what-we-build", label: page.capabilities.eyebrow || "What we build" },
    page.process.steps.length && { href: "#process", label: page.process.eyebrow || "Process" },
    page.results.items.length && { href: "#results", label: page.results.eyebrow || "Results" },
    services.length && { href: "#services", label: "Services" },
    page.faqs.items.length && { href: "#faq", label: page.faqs.eyebrow || "FAQ" },
  ].filter((item): item is JumpLink => Boolean(item));

  return (
    <>
      <SolutionHero page={page} groupLabel={groupLabel} jump={jump} />
      <SolutionChallenges challenges={page.challenges} />
      <SolutionCapabilities capabilities={page.capabilities} />
      <SolutionProcess process={page.process} />
      <SolutionResults results={page.results} />
      <SolutionServices services={services} />
      <SpFaq faq={page.faqs} />
      <SolutionClosing related={related} cta={page.cta} />
    </>
  );
}

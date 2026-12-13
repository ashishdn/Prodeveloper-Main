import type { RelatedService, ServicePage } from "@/lib/service-page";
import SpArchitecture from "./SpArchitecture";
import SpFaq from "./SpFaq";
import SpFeatures from "./SpFeatures";
import SpHero, { type JumpLink } from "./SpHero";
import SpIntegrations from "./SpIntegrations";
import SpPlans from "./SpPlans";
import SpProblems from "./SpProblems";
import SpProcess from "./SpProcess";
import SpRelated from "./SpRelated";
import SpTrust from "./SpTrust";
import SpUseCases from "./SpUseCases";

/**
 * A single service page built from the Exprovia API (one layout for every
 * service). Section order and background rhythm, top to bottom:
 * Hero (dark) > Challenge (white) > Use cases (soft) > What's included (white)
 * > How it works (dark) > Integrations (white) > Process (soft)
 * > Ways to work (dark) > Security (white) > FAQ (soft) > Related (white)
 * Contact calls lead to the home page form. Empty sections are left out.
 * Styles: src/styles/sections/service-page.css (+ service-detail.css for the
 * hero and related cards, faq.css for the FAQ).
 */
export default function ApiServicePage({
  page,
  related,
}: {
  page: ServicePage;
  related: RelatedService[];
}) {
  const jump: JumpLink[] = [
    page.problems.items.length && { href: "#challenge", label: page.problems.navLabel ?? "Challenge" },
    page.useCases.items.length && { href: "#use-cases", label: page.useCases.navLabel ?? "Use cases" },
    page.features.items.length && { href: "#whats-included", label: page.features.navLabel ?? "What's included" },
    page.architecture.stages.length && { href: "#how-it-works", label: page.architecture.navLabel ?? "How it works" },
    page.integrations.groups.length && { href: "#integrations", label: page.integrations.navLabel ?? "Integrations" },
    page.process.steps.length && { href: "#process", label: page.process.navLabel ?? "Process" },
    page.engagements.plans.length && { href: "#pricing", label: page.engagements.navLabel ?? "Pricing" },
    page.faq.items.length && { href: "#faq", label: page.faq.navLabel ?? "FAQ" },
  ].filter((item): item is JumpLink => Boolean(item));

  return (
    <>
      <SpHero page={page} jump={jump} />
      <SpProblems problems={page.problems} />
      <SpUseCases useCases={page.useCases} />
      <SpFeatures features={page.features} cta={page.hero.primary} />
      <SpArchitecture architecture={page.architecture} />
      <SpIntegrations integrations={page.integrations} />
      <SpProcess process={page.process} />
      <SpPlans engagements={page.engagements} />
      <SpTrust trust={page.trust} />
      <SpFaq faq={page.faq} />
      <SpRelated services={related} />
    </>
  );
}

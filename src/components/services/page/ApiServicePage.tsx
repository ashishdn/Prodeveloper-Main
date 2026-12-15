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
 * service). Sections run in the order a visitor decides in: the problem, what
 * they get and how it works, whether it fits them, how we would work together
 * and what it costs, then the details that reassure (integrations, security),
 * the remaining questions and where to go next. Background rhythm:
 * Hero (dark) > Challenge (white) > What's included (soft) > How it works
 * (dark) > Use cases (white) > Process (soft) > Ways to work (dark)
 * > Integrations (white) > Security (soft) > FAQ (white) > Related (soft)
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
    page.features.items.length && { href: "#whats-included", label: page.features.navLabel ?? "What's included" },
    page.architecture.stages.length && { href: "#how-it-works", label: page.architecture.navLabel ?? "How it works" },
    page.useCases.items.length && { href: "#use-cases", label: page.useCases.navLabel ?? "Use cases" },
    page.process.steps.length && { href: "#process", label: page.process.navLabel ?? "Process" },
    page.engagements.plans.length && { href: "#pricing", label: page.engagements.navLabel ?? "Pricing" },
    page.integrations.groups.length && { href: "#integrations", label: page.integrations.navLabel ?? "Integrations" },
    page.faq.items.length && { href: "#faq", label: page.faq.navLabel ?? "FAQ" },
  ].filter((item): item is JumpLink => Boolean(item));

  return (
    <>
      <SpHero page={page} jump={jump} />
      <SpProblems problems={page.problems} />
      <SpFeatures features={page.features} cta={page.hero.primary} surface="soft" />
      <SpArchitecture architecture={page.architecture} />
      <SpUseCases useCases={page.useCases} surface="white" />
      <SpProcess process={page.process} />
      <SpPlans engagements={page.engagements} />
      <SpIntegrations integrations={page.integrations} />
      <SpTrust trust={page.trust} surface="soft" />
      <SpFaq faq={page.faq} surface="white" />
      <SpRelated services={related} surface="soft" />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightArea } from "@/components/Spotlight";
import { CaseIcon } from "./icons";
import type { NeighbourModel } from "./model";
import type { Surface } from "./CaseStudySections";

function NeighbourCard({ project, direction }: { project: NeighbourModel; direction: "previous" | "next" }) {
  const label = direction === "previous" ? "Previous project" : "Next project";
  return (
    <Link
      href={project.href}
      className={`pd-case-next pd-case-next--${direction}`}
      data-spotlight
      aria-label={`${label}: ${project.name}`}
    >
      <span className="pd-case-next__thumb">
        {project.image && (
          <Image
            src={project.image.src}
            alt=""
            fill
            sizes="(max-width: 767px) 40vw, 260px"
            className="pd-case-next__img"
          />
        )}
      </span>
      <span className="pd-case-next__body">
        <span className="pd-case-next__dir">
          {direction === "previous" && <CaseIcon name="arrowLeft" />}
          {label}
          {direction === "next" && <CaseIcon name="arrowRight" />}
        </span>
        <span className="pd-case-next__kicker">{project.kicker}</span>
        <span className="pd-case-next__name">{project.name}</span>
      </span>
    </Link>
  );
}

// Previous / next project, with a thumbnail of each screenshot's top.
export default function CaseStudyMore({
  previous,
  next,
  surface,
}: {
  previous: NeighbourModel;
  next: NeighbourModel;
  surface: Surface;
}) {
  return (
    <section className={`pd-surface pd-surface--${surface} pd-case-more px-6 py-20 md:py-28`}>
      <div className="relative mx-auto max-w-7xl">
        <div className="pd-case-more__head">
          <SectionHeading align="left" eyebrow="Keep exploring" title="More" accent="projects" />
          <Link href="/project-showcase" className="pd-btn pd-btn--light pd-case-more__all">
            <span>All projects</span>
            <ButtonIcon />
          </Link>
        </div>
        <nav aria-label="More projects">
          <SpotlightArea className="pd-case-more__grid">
            <NeighbourCard project={previous} direction="previous" />
            <NeighbourCard project={next} direction="next" />
          </SpotlightArea>
        </nav>
      </div>
    </section>
  );
}

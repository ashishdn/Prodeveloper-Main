import Link from "next/link";
import { ButtonIcon } from "@/components/ButtonIcon";
import { SectionHeading } from "@/components/SectionHeading";
import type { ProjectResponse } from "@/services/projects";
import SelectedWorkCard from "./SelectedWorkCard";
import { SelectedWorksGrid } from "./SelectedWorksGrid";
import SelectedWorksSkeleton from "./SelectedWorksSkeleton";

export default function SelectedWorks({ projects }: { projects: ProjectResponse[] }) {
  return (
    <section
      id="portfolio"
      className="pd_reveal pd-surface pd-surface--dark py-16 md:py-24 lg:py-32 px-6"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="Crafted with precision"
          title="Selected"
          accent="Works"
          description="Recent websites and web apps I've designed, built and launched for clients around the world."
          tone="dark"
          className="mb-14 md:mb-20"
        />

        {projects.length === 0 ? (
          <SelectedWorksSkeleton />
        ) : (
          <SelectedWorksGrid refreshKey={projects.map((project) => project.id).join(",")}>
            {projects.map((project) => (
              <SelectedWorkCard key={project.id} project={project} />
            ))}
          </SelectedWorksGrid>
        )}

        <div className="relative z-10 mt-14 text-center md:mt-20">
          <Link href="/project-showcase" className="pd-btn">
            <span>See All Projects</span>
            <ButtonIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

import { SectionHeading } from "@/components/SectionHeading";
import { normalizeImageSource } from "@/lib/project-card";
import type { CaseStudyModel } from "./model";
import type { Surface } from "./CaseStudySections";
import ScreensGallery, { type Screen } from "./ScreensGallery";

/*
 * Project screens: the homepage screenshot (a full-page capture) as a window
 * you can scroll inside plus three views of it, then any extra screenshots
 * from src/data/case-studies.ts. Styles: .pd-case-screens in case-study.css.
 */
export default function CaseStudyScreens({
  study,
  gallery,
  surface,
}: {
  study: CaseStudyModel;
  gallery: string[];
  surface: Surface;
}) {
  const image = study.image;
  const full: Screen | null = image
    ? { ...image, title: "Full homepage", caption: "Top to bottom, as it is live.", position: 0 }
    : null;

  const views: Screen[] = image
    ? [
        { ...image, title: "Opening screen", caption: "What visitors see the moment the site loads.", position: 0 },
        { ...image, title: "Inside the page", caption: "The content sections further down.", position: 50 },
        { ...image, title: "Closing sections", caption: "The end of the page, down to the footer.", position: 100 },
      ]
    : [];

  // Extra screenshots: their size is unknown here, so they get a 16:10 box
  // and are shown at their own shape in the viewer.
  const extras: Screen[] = gallery.map((src, index) => ({
    src: normalizeImageSource(src),
    width: 1600,
    height: 1000,
    title: `Screen ${index + 1}`,
    caption: `${study.name}, screen ${index + 1}.`,
    position: null,
  }));

  if (!full && extras.length === 0) return null;

  return (
    <section
      id="screens"
      className={`pd-surface pd-surface--${surface} pd-case-screens-section px-6 py-20 md:py-28 lg:py-32`}
    >
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Project screens"
          title="A closer look at"
          accent={study.name}
          description="Scroll through the full homepage, or open any screen to see it larger."
        />
        <ScreensGallery name={study.name} full={full} screens={[...views, ...extras]} />
      </div>
    </section>
  );
}

import Image from "next/image";
import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { CaseIcon } from "./icons";
import type { CaseStudyModel } from "./model";
import type { Surface } from "./CaseStudySections";

/*
 * The full-page screenshot in a large browser window.
 *
 * Where CSS scroll-driven animations are supported (and motion is welcome),
 * the window sticks in view while the page scrolls past and the screenshot
 * glides through it from top to bottom, tied to the scroll position: no
 * JavaScript, only a transform on the inner image. Everywhere else the window
 * is a normal scroll box the visitor scrolls by hand (or with the keyboard).
 */
export default function CaseStudyPreview({
  study,
  surface,
}: {
  study: CaseStudyModel;
  surface: Surface;
}) {
  const image = study.image;
  if (!image) return null;

  const vars = {
    "--shot-ratio": (image.height / image.width).toFixed(4),
    // Upscaling a narrow screenshot more than ~2x turns it soft.
    "--frame-max": `${Math.round(Math.min(940, Math.max(640, image.width * 2)))}px`,
  } as CSSProperties;

  return (
    <section
      id="preview"
      className={`pd-surface pd-surface--${surface} pd-case-preview px-6 py-20 md:py-28 lg:py-32`}
    >
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Full-page preview"
          title="Explore the"
          accent="design"
          description={`Scroll through the ${study.name} homepage from top to bottom, right inside the browser window.`}
        />

        <div className="pd-case-preview__wrap" style={vars}>
          <div className="pd-case-preview__stage">
            <figure className="pd-case-browser">
              <div className="pd-case-browser__bar">
                <span className="pd-case-browser__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="pd-case-browser__url">
                  <CaseIcon name="lock" />
                  <span>{study.domain ?? study.name}</span>
                </span>
                {study.liveUrl ? (
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pd-case-browser__open"
                    aria-label={`Open ${study.name} live site in a new tab`}
                  >
                    <CaseIcon name="external" />
                  </a>
                ) : (
                  <span className="pd-case-browser__open" aria-hidden="true" />
                )}
              </div>
              <span className="pd-case-browser__progress" aria-hidden="true">
                <span />
              </span>
              <div
                className="pd-case-browser__viewport"
                tabIndex={0}
                role="region"
                aria-label={`Full-page screenshot of ${study.name}`}
              >
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 767px) 92vw, 940px"
                  alt={`Full-page screenshot of the ${study.name} website`}
                  className="pd-case-browser__shot"
                />
              </div>
              <span className="pd-case-browser__hint" aria-hidden="true">
                <CaseIcon name="mouse" />
                Scroll to explore
              </span>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

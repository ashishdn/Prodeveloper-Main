import Image from "next/image";
import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { CaseIcon } from "./icons";
import type { CaseStudyModel } from "./model";
import type { Surface } from "./CaseStudySections";

/*
 * The project's hero screenshot in a large browser window: a static 16:10
 * frame showing the top of the image. No scrolling animation.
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
    // Upscaling a narrow screenshot more than ~2x turns it soft.
    "--frame-max": `${Math.round(Math.min(1040, Math.max(640, image.width * 2)))}px`,
  } as CSSProperties;

  return (
    <section
      id="preview"
      className={`pd-surface pd-surface--${surface} pd-case-preview px-6 py-20 md:py-28 lg:py-32`}
    >
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Preview"
          title="A Look at the"
          accent="Homepage"
          description={`The ${study.name} homepage, as visitors see it the moment the site loads.`}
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
              <div className="pd-case-browser__viewport">
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 767px) 92vw, 1040px"
                  alt={`Homepage of the ${study.name} website`}
                  className="pd-case-browser__shot"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

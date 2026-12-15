"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { CaseStudyImage } from "./model";

/*
 * Before / after for a redesign: the new site underneath, the old one on top,
 * cut off at the handle. Drag (or use the arrow keys on) the slider to move
 * the cut. The slider is a real range input, so it works with keyboard and
 * screen readers.
 */
export default function BeforeAfter({
  before,
  after,
  name,
}: {
  before: CaseStudyImage;
  after: CaseStudyImage;
  name: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="pd-case-ba" style={{ "--ba": `${position}%` } as CSSProperties}>
      <div className="pd-case-ba__frame">
        <Image
          src={after.src}
          alt={`The ${name} website after the redesign`}
          fill
          sizes="(max-width: 1023px) 92vw, 720px"
          className="pd-case-ba__img"
        />
        <div className="pd-case-ba__before">
          <Image
            src={before.src}
            alt={`The ${name} website before the redesign`}
            fill
            sizes="(max-width: 1023px) 92vw, 720px"
            className="pd-case-ba__img"
          />
        </div>
        <span className="pd-case-ba__tag pd-case-ba__tag--before" aria-hidden="true">
          Before
        </span>
        <span className="pd-case-ba__tag pd-case-ba__tag--after" aria-hidden="true">
          After
        </span>
        <span className="pd-case-ba__handle" aria-hidden="true">
          <i />
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="pd-case-ba__range"
          aria-label={`Compare the ${name} website before and after the redesign`}
          aria-valuetext={`${position}% before`}
        />
      </div>
    </div>
  );
}

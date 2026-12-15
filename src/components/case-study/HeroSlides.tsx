"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { CaseIcon } from "./icons";
import type { CaseStudySlide } from "./model";

const INTERVAL = 3000;

/*
 * The hero screenshot as a slideshow in a browser frame: the slides change on
 * their own, and the dots underneath show where you are; click a dot to jump
 * to that slide (the timer then starts again from that slide). It pauses
 * while the pointer or keyboard focus is on it, while the tab is hidden and
 * for anyone who prefers reduced motion. One slide: no dots, no timer.
 */
export default function HeroSlides({
  slides,
  name,
  domain,
  live,
}: {
  slides: CaseStudySlide[];
  name: string;
  domain?: string;
  live: boolean;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % count);
    }, INTERVAL);
    return () => window.clearInterval(timer);
    // `active` restarts the timer after every change, so a clicked slide gets its full time.
  }, [count, paused, active]);

  return (
    <div
      className="pd-case-slides"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      style={{ "--slide-ms": `${INTERVAL}ms` } as CSSProperties}
    >
      <figure className="pd-case-browser pd-case-browser--hero">
        <div className="pd-case-browser__bar">
          <span className="pd-case-browser__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="pd-case-browser__url">
            <CaseIcon name="lock" />
            <span>{domain ?? name}</span>
          </span>
          <span className="pd-case-browser__open" aria-hidden="true" />
        </div>
        <div className="pd-case-browser__viewport pd-case-slides__viewport">
          {slides.map((slide, index) => (
            <div
              key={`${slide.src}-${slide.position}`}
              className="pd-case-slides__slide"
              data-active={index === active ? "" : undefined}
              aria-hidden={index === active ? undefined : true}
            >
              <Image
                src={slide.src}
                width={slide.width}
                height={slide.height}
                sizes="(max-width: 1023px) 92vw, 640px"
                alt={slide.alt}
                className="pd-case-browser__shot pd-case-slides__img"
                style={slide.position === null ? { objectPosition: "center" } : { objectPosition: `center ${slide.position}%` }}
                priority={index === 0}
              />
            </div>
          ))}
        </div>
      </figure>

      {live && (
        <span className="pd-case-hero__live" aria-hidden="true">
          <span className="pd-case-hero__live-dot" />
          Live
        </span>
      )}

      {count > 1 && (
        <div className="pd-case-slides__dots" data-paused={paused ? "" : undefined}>
          {slides.map((slide, index) => (
            <button
              key={`${slide.src}-${slide.position}`}
              type="button"
              className="pd-case-slides__dot"
              data-active={index === active ? "" : undefined}
              aria-current={index === active ? "true" : undefined}
              aria-label={`Show screen ${index + 1} of ${count}`}
              onClick={() => setActive(index)}
            >
              <i />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

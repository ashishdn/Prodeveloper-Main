"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getLenis } from "@/lib/smooth-scroll";
import { CaseIcon } from "./icons";

export type Screen = {
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  /** Where the tile crops a tall page screenshot (0 top, 100 bottom); null shows the image's top. */
  position: number | null;
};

/*
 * The project screens: the whole homepage in a window you can scroll inside,
 * three views of it (top, middle, end) and any extra screenshots. Every tile
 * opens a viewer (<dialog>) that shows the full image, scrolled to the part
 * the tile shows, with previous / next.
 * Hover only changes borders, shadows and the overlay's opacity.
 */
export default function ScreensGallery({
  name,
  full,
  screens,
}: {
  name: string;
  full: Screen | null;
  screens: Screen[];
}) {
  const all = useMemo(() => (full ? [full, ...screens] : screens), [full, screens]);
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (by: number) => setOpen((index) => (index === null ? index : (index + by + all.length) % all.length)),
    [all.length],
  );

  // Open / close the dialog and hold the page still while it is open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
    const lenis = getLenis();
    lenis?.stop();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [open]);

  // Scroll the viewer to the part of the page the tile shows.
  const placeImage = useCallback(() => {
    const stage = stageRef.current;
    const screen = open === null ? null : all[open];
    if (!stage || !screen) return;
    const max = stage.scrollHeight - stage.clientHeight;
    stage.scrollTop = screen.position === null ? 0 : (max * screen.position) / 100;
  }, [open, all]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  useEffect(placeImage, [placeImage]);

  const current = open === null ? null : all[open];
  const tileIndex = (index: number) => (full ? index + 1 : index);

  return (
    <>
      <div className={`pd-case-screens ${full ? "" : "pd-case-screens--flat"}`}>
        {full && (
          <figure className="pd-case-scroll">
            <div className="pd-case-scroll__bar">
              <span className="pd-case-browser__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="pd-case-scroll__hint">
                <CaseIcon name="mouse" />
                Scroll inside to explore
              </span>
              <button
                type="button"
                className="pd-case-scroll__expand"
                onClick={() => setOpen(0)}
                aria-label={`Open the full ${name} homepage`}
              >
                <CaseIcon name="expand" />
              </button>
            </div>
            <div
              className="pd-case-scroll__viewport"
              tabIndex={0}
              role="region"
              aria-label={`The full ${name} homepage. Scroll to explore.`}
            >
              <Image
                src={full.src}
                width={full.width}
                height={full.height}
                sizes="(max-width: 1023px) 92vw, 460px"
                alt={`The full ${name} homepage, top to bottom`}
                className="pd-case-scroll__img"
              />
            </div>
            <figcaption className="pd-case-scroll__caption">
              <strong>{full.title}</strong>
              <span>{full.caption}</span>
            </figcaption>
          </figure>
        )}

        <ul className="pd-case-shots">
          {screens.map((screen, index) => (
            <li key={`${screen.src}-${index}`} className="pd-case-shot" data-reveal>
              <button
                type="button"
                className="pd-case-shot__button"
                onClick={() => setOpen(tileIndex(index))}
                aria-label={`View larger: ${screen.title}`}
              >
                <span className="pd-case-shot__media">
                  <Image
                    src={screen.src}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 380px"
                    className="pd-case-shot__img"
                    style={{ objectPosition: `center ${screen.position ?? 0}%` }}
                  />
                  <span className="pd-case-shot__zoom" aria-hidden="true">
                    <CaseIcon name="expand" />
                  </span>
                </span>
                <span className="pd-case-shot__text">
                  <strong>{screen.title}</strong>
                  <span>{screen.caption}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="pd-case-viewer"
        aria-label={current ? `${name}: ${current.title}` : `${name} screens`}
        onClose={close}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        data-lenis-prevent
      >
        {current && (
          <div className="pd-case-viewer__panel">
            <div className="pd-case-viewer__head">
              <p className="pd-case-viewer__title">
                <strong>{current.title}</strong>
                <span>
                  {(open ?? 0) + 1} / {all.length}
                </span>
              </p>
              <div className="pd-case-viewer__actions">
                {all.length > 1 && (
                  <>
                    <button type="button" onClick={() => step(-1)} aria-label="Previous screen">
                      <CaseIcon name="arrowLeft" />
                    </button>
                    <button type="button" onClick={() => step(1)} aria-label="Next screen">
                      <CaseIcon name="arrowRight" />
                    </button>
                  </>
                )}
                <button type="button" onClick={close} aria-label="Close" autoFocus>
                  <CaseIcon name="close" />
                </button>
              </div>
            </div>
            <div ref={stageRef} className="pd-case-viewer__stage" tabIndex={0}>
              <Image
                key={`${current.src}-${open}`}
                src={current.src}
                width={current.width}
                height={current.height}
                sizes="(max-width: 960px) 100vw, 960px"
                alt={`${name}: ${current.title}`}
                className="pd-case-viewer__img"
                style={{ maxWidth: `${Math.round(current.width * 1.1)}px` }}
                onLoad={placeImage}
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

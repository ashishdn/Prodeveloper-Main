// Round arrow badge used inside `.pd-btn` pill buttons (styles in brand.css).
// It renders two arrows so the hover state can slide one out and the next in.

type Direction = "right" | "down" | "left";

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function ButtonIcon({ direction = "right" }: { direction?: Direction }) {
  return (
    <span className="pd-btn__icon" data-dir={direction} aria-hidden="true">
      <Arrow />
      <Arrow />
    </span>
  );
}

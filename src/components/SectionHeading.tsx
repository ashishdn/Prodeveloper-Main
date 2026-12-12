import type { ReactNode } from "react";

// Shared section header: small eyebrow pill, compact title with a green
// gradient accent, and a muted subtitle. Styles live in brand.css.
export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "center",
  tone = "light",
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  accent?: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <div
      className={`pd-heading pd-heading--${align} pd-heading--${tone} ${className}`}
    >
      {eyebrow && (
        <span className="pd-eyebrow">
          <span className="pd-eyebrow__dot" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <Tag className="pd-heading__title">
        {title}
        {accent && (
          <>
            {" "}
            <span className="pd-accent">{accent}</span>
          </>
        )}
      </Tag>
      {description && <p className="pd-heading__desc">{description}</p>}
    </div>
  );
}

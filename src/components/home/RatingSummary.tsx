import Image from "next/image";
import { StarRow } from "./FeedbackCard";

export default function RatingSummary({
  average,
  title,
  meta,
  avatars = [],
}: {
  average: string;
  title: string;
  meta: string;
  avatars?: string[];
}) {
  const faces = [...new Set(avatars)].slice(0, 3);

  return (
    <div className="pd-rating-card">
      <span className="pd-rating-card__score">{average}</span>
      <div>
        <StarRow rating={Number(average)} />
        <p className="pd-rating-card__title">{title}</p>
        <p className="pd-rating-card__meta">{meta}</p>
      </div>
      {faces.length > 0 && (
        <div className="pd-rating-card__faces hidden sm:flex" aria-hidden="true">
          {faces.map((src) => (
            <span key={src}>
              <Image src={src} alt="" width={68} height={68} sizes="34px" />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

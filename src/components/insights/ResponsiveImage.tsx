import { sizedImage } from "@/lib/exprovia-content";

const WIDTHS = [480, 800, 1200, 1600];

/**
 * An API image at a few widths, so the browser downloads only what it needs
 * (insights, category artwork, case studies). Images from other hosts are
 * shown as they are. Pass width/height only where the CSS does not size the
 * image itself; without them the markup sizes nothing.
 */
export default function ResponsiveImage({
  src,
  alt,
  sizes,
  className,
  eager = false,
  width,
  height,
  widths = WIDTHS,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  eager?: boolean;
  width?: number;
  height?: number;
  widths?: number[];
}) {
  const resizable = sizedImage(src, widths[0]) !== src;
  return (
    // API images come from Cloudinary, which next/image would need listed in
    // next.config; sizedImage() asks Cloudinary for each width instead.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resizable ? sizedImage(src, widths[Math.min(2, widths.length - 1)]) : src}
      srcSet={resizable ? widths.map((w) => `${sizedImage(src, w)} ${w}w`).join(", ") : undefined}
      sizes={resizable ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}

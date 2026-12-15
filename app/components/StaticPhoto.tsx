import type { CSSProperties } from "react";

type StaticPhotoProps = {
  name: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  widths?: readonly number[];
  className: string;
  style?: CSSProperties;
  priority?: boolean;
};

export default function StaticPhoto({
  name,
  alt,
  width,
  height,
  sizes,
  widths = [384, 768, 1152],
  className,
  style,
  priority = false,
}: StaticPhotoProps) {
  const path = `/images/responsive/${name}`;
  const srcSet = widths.map((size) => `${path}-${size}.webp ${size}w`).join(", ");

  return (
    // eslint-disable-next-line @next/next/no-img-element -- Pre-generated variants supply responsive image delivery without a runtime optimizer.
    <img
      src={`${path}-${widths[widths.length - 1]}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={style}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}

import Image from "next/image";
import { urlFor } from "@/sanity/image";
import type { SanityImage as SanityImageType } from "@/sanity/queries";

type Props = {
  image: SanityImageType;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** If set, crops to this aspect ratio (e.g. 4/5). Otherwise keeps the natural ratio. */
  ratio?: number;
};

export function SanityImage({ image, alt, sizes = "100vw", priority, className, ratio }: Props) {
  if (!image?.asset) return null;
  // Asset ref looks like image-<id>-<width>x<height>-<ext>
  const dims = image.asset._ref.match(/-(\d+)x(\d+)-/);
  const w = dims ? Number(dims[1]) : 1600;
  const h = dims ? Number(dims[2]) : 1200;
  const width = 1600;
  const height = ratio ? Math.round(width / ratio) : Math.round((h / w) * width);
  let builder = urlFor(image).width(width).auto("format");
  if (ratio) builder = builder.height(height).fit("crop");
  return (
    <Image
      src={builder.url()}
      alt={alt ?? image.alt ?? ""}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}

import { SanityImage } from "./SanityImage";
import type { Project } from "@/sanity/queries";

export function ProjectGallery({ project, skip = 0 }: { project: Project; skip?: number }) {
  const all = project.gallery?.length ? project.gallery : project.coverImage ? [project.coverImage] : [];
  const images = all.slice(skip);
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4 md:gap-6">
      {images.map((img, i) => (
        <figure key={img._key ?? i}>
          <SanityImage
            image={img}
            alt={img.alt ?? project.title}
            priority={i === 0 && skip === 0}
            sizes="(min-width:1024px) 1024px, 100vw"
            className="h-auto w-full"
          />
          {img.caption && <figcaption className="mt-2 text-xs text-neutral-500">{img.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

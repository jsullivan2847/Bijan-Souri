import Link from "next/link";
import { SanityImage } from "./SanityImage";
import type { ProjectSummary } from "@/sanity/queries";

export function ProjectGrid({ projects }: { projects: ProjectSummary[] }) {
  if (!projects.length) {
    return <p className="px-5 py-10 text-sm text-neutral-500 md:px-10">No projects yet.</p>;
  }
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-10 px-5 pb-16 sm:grid-cols-2 md:px-10 lg:grid-cols-3">
      {projects.map((p, i) => (
        <li key={p._id}>
          <Link href={`/work/${p.slug}`} className="group block">
            {p.coverImage && (
              <div className="overflow-hidden bg-neutral-100">
                <SanityImage
                  image={p.coverImage}
                  alt={p.title}
                  ratio={4 / 5}
                  priority={i < 2}
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            )}
            <div className="mt-3 text-sm">
              <div className="font-medium">{p.title}</div>
              <div className="text-neutral-500">{[p.client, p.year].filter(Boolean).join(" · ")}</div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

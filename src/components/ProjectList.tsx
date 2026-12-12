"use client";

import Link from "next/link";
import { useState } from "react";
import { SanityImage } from "./SanityImage";
import type { ProjectSummary } from "@/sanity/queries";

export function ProjectList({ projects }: { projects: ProjectSummary[] }) {
  const [activeId, setActiveId] = useState(projects[0]?._id);

  if (!projects.length) {
    return <p className="px-5 py-10 text-sm text-neutral-500 md:px-10">No projects yet.</p>;
  }

  return (
    <div className="px-5 pb-16 md:px-10 lg:grid lg:grid-cols-2 lg:gap-16">
      <ul className="flex flex-col gap-10 lg:gap-0">
        {projects.map((p, i) => (
          <li key={p._id}>
            <Link
              href={`/work/${p.slug}`}
              onMouseEnter={() => setActiveId(p._id)}
              onFocus={() => setActiveId(p._id)}
              className="group block lg:py-3"
            >
              {/* Mobile: hero image above each title */}
              {p.heroImage && (
                <div className="mb-3 overflow-hidden bg-neutral-100 lg:hidden">
                  <SanityImage
                    image={p.heroImage}
                    alt={p.title}
                    priority={i < 2}
                    sizes="100vw"
                    className="h-auto w-full"
                  />
                </div>
              )}
              <div
                className={`font-display text-xl transition-[opacity,color] lg:text-4xl ${
                  activeId === p._id ? "lg:text-green-600 lg:opacity-100" : "lg:opacity-40"
                }`}
              >
                {p.title}
              </div>
              <div className="mt-1 text-sm text-neutral-500">{[p.client, p.year].filter(Boolean).join(" · ")}</div>
            </Link>
          </li>
        ))}
      </ul>

      {/* Desktop: gallery panel that follows the hovered/focused project */}
      <div className="hidden lg:block" aria-hidden="true">
        <div className="sticky top-8 grid">
          {projects.map((p, i) => (
            <div
              key={p._id}
              className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                activeId === p._id ? "opacity-100" : "opacity-0"
              }`}
            >
              {p.heroImage && (
                <SanityImage
                  image={p.heroImage}
                  alt=""
                  priority={i === 0}
                  sizes="50vw"
                  className="h-auto w-full max-w-xl bg-neutral-100"
                />
              )}
              {p.description && (
                <p className="mt-4 max-w-xl text-sm leading-relaxed line-clamp-4">{p.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import type { Project } from "@/sanity/queries";

export function ProjectInfo({ project, as: Tag = "h1" }: { project: Project; as?: "h1" | "h2" }) {
  const meta = [project.client, project.role, project.year].filter(Boolean).join(" · ");
  return (
    <div className="mb-8 max-w-2xl">
      <Tag className="font-display text-2xl">{project.title}</Tag>
      {meta && <p className="mt-1 text-sm text-neutral-500">{meta}</p>}
      {project.description && <p className="mt-4 text-sm leading-relaxed">{project.description}</p>}
    </div>
  );
}

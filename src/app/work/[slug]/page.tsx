import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectInfo } from "@/components/ProjectInfo";
import { getProject, getProjectSlugs } from "@/sanity/queries";

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  // Cache Components needs at least one sample param at build time.
  return slugs.length ? slugs : [{ slug: "_placeholder" }];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  return { title: project?.title ?? "Project", description: project?.description };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  return (
    <article className="px-5 pb-20 md:px-10">
      <Link href="/work" className="mb-6 inline-block text-sm text-neutral-500 hover:text-black">
        ← Work
      </Link>
      <ProjectInfo project={project} />
      <ProjectGallery project={project} />
    </article>
  );
}

import type { Metadata } from "next";
import { ProjectGrid } from "@/components/ProjectGrid";
import { getProjects } from "@/sanity/queries";

export const metadata: Metadata = { title: "Work" };

export default async function WorkPage() {
  return <ProjectGrid projects={await getProjects()} />;
}

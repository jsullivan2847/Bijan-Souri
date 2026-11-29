import Link from "next/link";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectInfo } from "@/components/ProjectInfo";
import { getHeroProject } from "@/sanity/queries";

export default async function Home() {
  const hero = await getHeroProject();
  if (!hero) {
    return <p className="px-5 py-10 text-sm text-neutral-500 md:px-10">Content coming soon.</p>;
  }
  return (
    <section className="px-5 pb-20 md:px-10">
      <ProjectInfo project={hero} as="h2" />
      <ProjectGallery project={hero} />
      <div className="mx-auto mt-10 max-w-5xl text-sm">
        <Link href="/work" className="underline underline-offset-4">
          See all work →
        </Link>
      </div>
    </section>
  );
}

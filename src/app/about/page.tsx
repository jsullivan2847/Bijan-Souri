import type { Metadata } from "next";
import { PortableText } from "next-sanity";
import { SanityImage } from "@/components/SanityImage";
import { getAbout } from "@/sanity/queries";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const about = await getAbout();
  return (
    <div className="grid gap-8 px-5 pb-20 md:grid-cols-2 md:px-10">
      {about.portrait && (
        <SanityImage image={about.portrait} sizes="(min-width:768px) 50vw, 100vw" className="h-auto w-full md:order-2" />
      )}
      <div className="max-w-xl space-y-4 text-sm leading-relaxed md:order-1">
        {about.bio ? (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          <PortableText value={about.bio as any} />
        ) : (
          <p className="text-neutral-500">Bio coming soon.</p>
        )}
      </div>
    </div>
  );
}

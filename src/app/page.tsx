import { ProjectList } from "@/components/ProjectList";
import { SanityImage } from "@/components/SanityImage";
import { SeeWorkButton } from "@/components/SeeWorkButton";
import { getHeroProject, getProjects, getSiteSettings } from "@/sanity/queries";

export default async function Home() {
  const [hero, projects, { profileImage }] = await Promise.all([
    getHeroProject(),
    getProjects(),
    getSiteSettings(),
  ]);
  // Hero project goes first so it's the one selected when the list loads.
  const ordered = hero ? [...projects.filter((p) => p._id === hero._id), ...projects.filter((p) => p._id !== hero._id)] : projects;
  return (
    <>
      <div className="flex min-h-[calc(100svh-9.25rem)] lg:min-h-[calc(100svh-6.25rem)] flex-col px-5 pb-20 md:px-10">
        {profileImage && (
          <div className="mx-auto mb-8 w-full max-w-5xl bg-[#ffe600] p-4 pb-10 lg:-mt-[5.25rem] lg:max-w-xs xl:max-w-lg 2xl:max-w-xl">
            <div className="relative [container-type:inline-size]">
            <SanityImage
              image={profileImage}
              alt={profileImage.alt ?? "Profile picture"}
              priority
              sizes="(min-width:1024px) 1024px, 100vw"
              className="block h-auto w-full lg:max-h-[calc(100svh-16.5rem)] lg:object-cover"
            />
            {/* Baseline sits on the image's bottom edge so the "j" hangs below it. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[-0.2em] left-[3cqw] whitespace-nowrap font-bold leading-none tracking-[-0.04em] text-[#0066ff]"
              style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif', fontSize: "14cqw" }}
            >
              BijAn SouRi
            </span>
            </div>
          </div>
        )}
        <div className="mt-auto flex justify-center">
          <SeeWorkButton targetId="work" />
        </div>
      </div>
      <div id="work" className="scroll-mt-6">
        <ProjectList projects={ordered} />
      </div>
    </>
  );
}

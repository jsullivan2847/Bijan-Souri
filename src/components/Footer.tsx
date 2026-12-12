import { getSiteSettings } from "@/sanity/queries";

export async function Footer() {
  "use cache";
  const settings = await getSiteSettings();
  const email = settings.email ?? "bijanesouri@gmail.com";
  const instagram = settings.instagram ?? "https://www.instagram.com/beejann/";
  return (
    <footer className="pointer-events-none sticky bottom-0 z-10 flex flex-wrap items-center gap-x-6 gap-y-1 bg-transparent px-5 py-3 text-xs text-red-600 md:px-10">
      <span>© {new Date().getFullYear()} Bijan Souri</span>
      <a href={`mailto:${email}`} className="pointer-events-auto underline-offset-4 hover:underline">
        {email}
      </a>
      <a href={instagram} target="_blank" rel="noopener noreferrer" className="pointer-events-auto underline-offset-4 hover:underline">
        Instagram
      </a>
    </footer>
  );
}

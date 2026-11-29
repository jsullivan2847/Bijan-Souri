import Link from "next/link";
import { getSiteSettings } from "@/sanity/queries";

const links = [
  { href: "/work", label: "Work" },
  { href: "/archive", label: "Archive" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export async function Header() {
  const settings = await getSiteSettings();
  return (
    <header className="px-5 pt-6 pb-4 md:px-10 md:pt-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
        <Link href="/" className="leading-tight">
          <span className="block font-display text-xl">{settings.title ?? "Bijan Souri"}</span>
          <span className="block text-sm text-neutral-500">{settings.jobTitle ?? "Production Designer"}</span>
        </Link>
        <nav aria-label="Primary">
          <ul className="flex gap-6 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="py-2 hover:underline underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

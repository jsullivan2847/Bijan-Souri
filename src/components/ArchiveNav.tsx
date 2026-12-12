"use client";

export type ArchiveNavItem = { id: string; label: string };

export function ArchiveNav({ items }: { items: ArchiveNavItem[] }) {
  return (
    <nav
      aria-label="Archive sections"
      className="sticky top-0 z-10 -mx-5 mb-10 bg-background/95 px-5 py-3 backdrop-blur md:-mx-10 md:px-10"
    >
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="font-medium text-green-600 underline-offset-4 hover:text-green-700 hover:underline"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

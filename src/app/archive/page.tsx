import type { Metadata } from "next";
import { ArchiveNav } from "@/components/ArchiveNav";
import { getArchive, type ArchiveEntry } from "@/sanity/queries";

export const metadata: Metadata = { title: "Archive" };

function groupBySection(entries: ArchiveEntry[]) {
  const groups = new Map<string, ArchiveEntry[]>();
  for (const e of entries) {
    const key = e.section ?? "";
    groups.set(key, [...(groups.get(key) ?? []), e]);
  }
  return [...groups.entries()];
}

function sectionId(section: string, i: number) {
  const slug = section.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `section-${slug || i}`;
}

export default async function ArchivePage() {
  const entries = await getArchive();
  if (!entries.length) {
    return <p className="px-5 py-10 text-sm text-neutral-500 md:px-10">No entries yet.</p>;
  }
  const groups = groupBySection(entries);
  const navItems = groups.flatMap(([section], i) => (section ? [{ id: sectionId(section, i), label: section }] : []));
  return (
    <div className="px-5 pb-20 md:px-10">
      {navItems.length > 1 && <ArchiveNav items={navItems} />}
      <div className="space-y-12">
      {groups.map(([section, rows], i) => (
        <section key={section} id={sectionId(section, i)} className="scroll-mt-16">
          {section && <h2 className="mb-2 font-display text-xl">{section}</h2>}
          <table className="w-full max-w-5xl text-left text-sm">
            <thead className="hidden text-neutral-500 md:table-header-group">
              <tr className="border-b border-neutral-200">
                <th className="w-[40%] py-2 pr-4 font-normal">Project</th>
                <th className="w-[25%] py-2 pr-4 font-normal">Credit</th>
                <th className="w-[10%] py-2 pr-4 font-normal">Year</th>
                <th className="py-2 font-normal">Director</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e._id} className="block border-b border-neutral-200 py-3 md:table-row md:py-0">
                  <td className="block pr-4 md:table-cell md:py-3">
                    {e.link ? (
                      <a href={e.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                        {e.project}
                      </a>
                    ) : (
                      e.project
                    )}
                  </td>
                  <td className="block pr-4 text-neutral-500 md:table-cell md:py-3 md:text-inherit">{e.credit}</td>
                  <td className="block pr-4 text-neutral-500 md:table-cell md:py-3 md:text-inherit">{e.year}</td>
                  <td className="block text-neutral-500 md:table-cell md:py-3 md:text-inherit">{e.director}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      </div>
    </div>
  );
}

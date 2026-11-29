import type { Metadata } from "next";
import { getArchive } from "@/sanity/queries";

export const metadata: Metadata = { title: "Archive" };

export default async function ArchivePage() {
  const entries = await getArchive();
  if (!entries.length) {
    return <p className="px-5 py-10 text-sm text-neutral-500 md:px-10">No entries yet.</p>;
  }
  return (
    <div className="px-5 pb-20 md:px-10">
      <table className="w-full max-w-5xl text-left text-sm">
        <thead className="hidden text-neutral-500 md:table-header-group">
          <tr className="border-b border-neutral-200">
            <th className="py-2 pr-4 font-normal">Project</th>
            <th className="py-2 pr-4 font-normal">Credit</th>
            <th className="py-2 pr-4 font-normal">Year</th>
            <th className="py-2 font-normal">Director</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e) => (
            <tr
              key={e._id}
              className="block border-b border-neutral-200 py-3 md:table-row md:py-0"
            >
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
    </div>
  );
}

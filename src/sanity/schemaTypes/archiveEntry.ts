import { defineField, defineType } from "sanity";

export const archiveEntry = defineType({
  name: "archiveEntry",
  title: "Archive entry",
  type: "document",
  fields: [
    defineField({ name: "project", type: "string", validation: (r) => r.required() }),
    defineField({ name: "credit", type: "string", description: "e.g. Production Designer, Art Director" }),
    defineField({ name: "year", type: "string" }),
    defineField({ name: "director", type: "string" }),
    defineField({ name: "link", type: "url", description: "Optional: YouTube, Vimeo or press link." }),
    defineField({
      name: "order",
      type: "number",
      description: "Lower numbers appear first. Leave blank to sort by year (newest first).",
    }),
  ],
  preview: { select: { title: "project", subtitle: "year" } },
});

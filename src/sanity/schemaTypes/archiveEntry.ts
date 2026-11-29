import { defineField, defineType } from "sanity";

export const archiveEntry = defineType({
  name: "archiveEntry",
  title: "Archive entry",
  type: "document",
  fields: [
    defineField({
      name: "section",
      type: "string",
      description: "Group heading in the Archive, e.g. Music Videos, Commercials, Photo.",
      options: {
        list: ["Music Videos", "Commercials", "Films/Shorts/Series", "Photo"],
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: "project", type: "string", validation: (r) => r.required() }),
    defineField({ name: "credit", type: "string", description: "e.g. Production Designer, Art Director" }),
    defineField({ name: "year", type: "string" }),
    defineField({ name: "director", type: "string" }),
    defineField({ name: "link", type: "url", description: "Optional: YouTube, Vimeo or press link." }),
    defineField({
      name: "order",
      type: "number",
      description: "Lower numbers appear first. Leave blank to sort by year (newest first). Entries are grouped by section.",
    }),
  ],
  preview: { select: { title: "project", subtitle: "year" } },
});

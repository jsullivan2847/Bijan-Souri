import { defineArrayMember, defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "year", type: "string" }),
    defineField({ name: "client", title: "Client / Studio", type: "string" }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "description", type: "text", rows: 4 }),
    defineField({
      name: "coverImage",
      type: "image",
      options: { hotspot: true },
      validation: (r) => r.required(),
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "gallery",
      description: "Drag to reorder. Images appear in this order on the project page.",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Alt text", type: "string" }),
            defineField({ name: "caption", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "order",
      type: "number",
      description: "Lower numbers appear first. Leave blank to sort by newest.",
    }),
  ],
  orderings: [
    { title: "Manual order", name: "manual", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "title", subtitle: "year", media: "coverImage" },
  },
});

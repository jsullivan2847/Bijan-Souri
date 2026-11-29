import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Name", type: "string", initialValue: "Bijan Souri" }),
    defineField({ name: "jobTitle", type: "string", initialValue: "Production Designer" }),
    defineField({
      name: "heroProject",
      title: "Hero project",
      type: "reference",
      to: [{ type: "project" }],
      description: "This project's images are shown on the Home page.",
    }),
    defineField({ name: "email", title: "Public contact email", type: "string" }),
    defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
    defineField({
      name: "shareImage",
      title: "Social share image",
      type: "image",
      description: "Shown when the site is shared in messages / social.",
    }),
  ],
  preview: { prepare: () => ({ title: "Site Settings" }) },
});

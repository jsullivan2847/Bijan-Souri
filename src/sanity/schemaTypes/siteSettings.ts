import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Name", type: "string", initialValue: "Bijan Souri" }),
    defineField({ name: "jobTitle", type: "string", initialValue: "Production Designer" }),
    defineField({
      name: "profileImage",
      title: "Profile picture",
      type: "image",
      options: { hotspot: true },
      description: "Shown at the top of the Home page, above the hero project.",
    }),
    defineField({
      name: "heroProject",
      title: "Hero project",
      type: "reference",
      to: [{ type: "project" }],
      description: "The project shown on the Home page (below the profile picture). Change it to feature a different project.",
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

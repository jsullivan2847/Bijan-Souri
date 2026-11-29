"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "@/sanity/env";
import { schemaTypes } from "@/sanity/schemaTypes";

const singletons = ["about", "siteSettings"];

export default defineConfig({
  name: "default",
  title: "Bijan Souri",
  basePath: "/studio",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.documentTypeListItem("project").title("Work (projects)"),
            S.documentTypeListItem("archiveEntry").title("Archive"),
            S.divider(),
            S.listItem()
              .title("About")
              .child(S.document().schemaType("about").documentId("about")),
            S.listItem()
              .title("Site Settings")
              .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  document: {
    // Hide "create new" for singletons
    newDocumentOptions: (prev) => prev.filter((t) => !singletons.includes(t.templateId)),
  },
});

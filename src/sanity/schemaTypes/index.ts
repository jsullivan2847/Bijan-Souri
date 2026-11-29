import type { SchemaTypeDefinition } from "sanity";
import { about } from "./about";
import { archiveEntry } from "./archiveEntry";
import { project } from "./project";
import { siteSettings } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [project, archiveEntry, about, siteSettings];

import { cacheLife, cacheTag } from "next/cache";
import { client } from "./client";
import { sanityConfigured } from "./env";

export type SanityImage = {
  asset?: { _ref: string };
  alt?: string;
  caption?: string;
  hotspot?: unknown;
  crop?: unknown;
  _key?: string;
};

export type ProjectSummary = {
  _id: string;
  title: string;
  slug: string;
  year?: string;
  client?: string;
  coverImage?: SanityImage;
  description?: string;
  /** First gallery image, falling back to the cover. */
  heroImage?: SanityImage;
};

export type Project = ProjectSummary & {
  role?: string;
  gallery?: SanityImage[];
};

export type ArchiveEntry = {
  _id: string;
  section?: string;
  project: string;
  credit?: string;
  year?: string;
  director?: string;
  link?: string;
};

export type SiteSettings = {
  title?: string;
  jobTitle?: string;
  email?: string;
  instagram?: string;
  profileImage?: SanityImage;
};

export type About = {
  bio?: unknown[];
  portrait?: SanityImage;
};

const SUMMARY = `_id, title, "slug": slug.current, year, client, coverImage`;
const ORDER = `order(coalesce(order, 9999) asc, _createdAt desc)`;

async function safeFetch<T>(query: string, params: Record<string, unknown>, fallback: T): Promise<T> {
  if (!sanityConfigured) return fallback;
  try {
    return (await client.fetch<T>(query, params)) ?? fallback;
  } catch (err) {
    console.error("Sanity fetch failed:", err);
    return fallback;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag("sanity");
  cacheLife("max");
  return safeFetch(`*[_type == "siteSettings"][0]`, {}, {});
}

export async function getProjects(): Promise<ProjectSummary[]> {
  "use cache";
  cacheTag("sanity");
  cacheLife("max");
  return safeFetch(`*[_type == "project"] | ${ORDER} {${SUMMARY}, description, "heroImage": coalesce(gallery[0], coverImage)}`, {}, []);
}

/** The project chosen as "Hero project" in Site Settings; falls back to the first project. */
export async function getHeroProject(): Promise<Project | null> {
  "use cache";
  cacheTag("sanity");
  cacheLife("max");
  const FIELDS = `${SUMMARY}, role, description, gallery`;
  const hero = await safeFetch<Project | null>(
    `*[_type == "siteSettings"][0].heroProject->{${FIELDS}}`,
    {},
    null,
  );
  if (hero) return hero;
  return safeFetch<Project | null>(`*[_type == "project"] | ${ORDER} [0]{${FIELDS}}`, {}, null);
}

export async function getArchive(): Promise<ArchiveEntry[]> {
  "use cache";
  cacheTag("sanity");
  cacheLife("max");
  return safeFetch(
    `*[_type == "archiveEntry"] | order(coalesce(order, 9999) asc, year desc, _createdAt desc){_id, section, project, credit, year, director, link}`,
    {},
    [],
  );
}

export async function getProjectSlugs(): Promise<{ slug: string }[]> {
  "use cache";
  cacheTag("sanity");
  cacheLife("max");
  return safeFetch(`*[_type == "project" && defined(slug.current)]{"slug": slug.current}`, {}, []);
}

export async function getProject(slug: string): Promise<Project | null> {
  "use cache";
  cacheTag("sanity");
  cacheLife("max");
  return safeFetch<Project | null>(
    `*[_type == "project" && slug.current == $slug][0]{${SUMMARY}, role, description, gallery}`,
    { slug },
    null,
  );
}

export async function getAbout(): Promise<About> {
  "use cache";
  cacheTag("sanity");
  cacheLife("max");
  return safeFetch(`*[_type == "about"][0]`, {}, {});
}

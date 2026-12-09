
import type { MetadataRoute } from "next";
import { getCachedAllProjects } from "@/lib/actions/project.actions";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const BASE_URL = "https://fact.rw";

  const result = await getCachedAllProjects({
    query: "",
    category: "",
    page: 1,
    limit: 1000,
  });

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      priority: 1,
    },
    {
      url: `${BASE_URL}/about-us`,
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/projects`,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/contact-us`,
      priority: 0.6,
    },
  ];

  const projectPages: MetadataRoute.Sitemap = (
    result?.projects ?? []
  ).map((project: { slug: string }) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
  }));

  return [...staticPages, ...projectPages];
}

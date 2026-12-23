import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const BASE_URL = "https://fact.rw";

  return [
    { url: `${BASE_URL}/about-us` },
    { url: `${BASE_URL}/` },
    
    { url: `${BASE_URL}/projects/[slug]` },
    { url: `${BASE_URL}/contact-us` },
  ];
}
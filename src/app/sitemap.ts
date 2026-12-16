import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";

const BASE_URL = "https://saibhargavareddysathi.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-14";
  const projectEntries: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: `${BASE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...projectEntries,
  ];
}

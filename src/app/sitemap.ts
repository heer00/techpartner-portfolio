import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { PROJECTS } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-30";

  const staticRoutes = [
    "",
    "/services",
    "/work",
    "/about",
    "/contact",
    "/concepts",
    "/option-2",
    "/option-3",
    "/option-4",
    "/option-5",
    "/option-6",
    "/option-7",
    "/option-8",
    "/option-9",
    "/option-10",
    "/semi-final",
  ].map(
    (route) => ({
      url: `${SITE_CONFIG.url}${route}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${SITE_CONFIG.url}/work/${project.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}

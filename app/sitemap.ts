import type { MetadataRoute } from "next";
import { categories } from "@/lib/prompt-data";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/zh"].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.95
  }));

  const promptRoutes = [
    ...categories.en.map((category) => `/prompts/${category.slug}`),
    ...categories.zh.map((category) => `/zh/prompts/${category.slug}`)
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75
  }));

  return [...staticRoutes, ...promptRoutes];
}

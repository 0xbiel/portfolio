import type { MetadataRoute } from "next";

// Change this when the content changes; search engines ignore dates that move on every build
const lastModified = "2026-12-30";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://biel.codes",
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://biel.codes/armgt",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}

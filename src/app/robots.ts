import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: ["OAI-SearchBot", "GPTBot", "PerplexityBot", "ClaudeBot"],
        allow: "/",
      },
    ],
    sitemap: "https://biel.codes/sitemap.xml",
    host: "https://biel.codes",
  };
}

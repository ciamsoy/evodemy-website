import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: ["GPTBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Googlebot-Extended"],
        allow: "/",
      },
    ],
    sitemap: "https://evodemy.com/sitemap.xml",
    host: "https://evodemy.com",
  };
}

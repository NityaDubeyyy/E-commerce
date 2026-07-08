import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "PerplexityBot",
          "Google-Extended",
          "Googlebot",
          "ChatGPT-User",
          "OAI-SearchBot",
          "GPTBot",
          "z.ai",
          "magpie-crawler",
          "ClaudeBot",
          "Claude-Web"
        ],
        allow: ["/", "/llms.txt"],
      }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
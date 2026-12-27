import type { MetadataRoute } from "next";
import { getCmsContent } from "@/lib/cms";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prod1.besukijaya.co.id";
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"];

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { seoGeo } = await getCmsContent();
  return {
    rules: seoGeo.allowAiCrawlers
      ? [
          { userAgent: "*", allow: "/", disallow: "/api/" },
          { userAgent: AI_BOTS, allow: ["/", "/llms.txt"], disallow: "/api/" },
        ]
      : [
          { userAgent: "*", allow: "/", disallow: "/api/" },
          { userAgent: AI_BOTS, disallow: "/" },
        ],
    sitemap: `${base}/sitemap.xml`,
  };
}

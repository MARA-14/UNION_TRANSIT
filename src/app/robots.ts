import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Robots des moteurs de recherche et des assistants IA (ChatGPT, Claude, Perplexity, Gemini, Copilot…).
// Ils sont nommés explicitement et autorisés : nous voulons que ces outils lisent et citent le site.
const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "meta-externalagent",
  "DuckAssistBot",
  "MistralAI-User",
];

const DISALLOW = ["/fr/bientot-disponible"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow: DISALLOW },
      { userAgent: "*", allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

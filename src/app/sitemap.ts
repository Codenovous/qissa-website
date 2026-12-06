import type { MetadataRoute } from "next";
import { HTML_LANG, LOCALES } from "@/lib/i18n";
import { siteUrl } from "@/content/site";

const PATHS = ["", "/menu", "/story", "/reservations", "/private-dining", "/gallery", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return PATHS.flatMap((p) =>
    LOCALES.map((l) => ({
      url: `${base}/${l}${p}`,
      changeFrequency: p === "/menu" ? "weekly" : "monthly",
      priority: p === "" ? 1 : p === "/menu" ? 0.9 : p === "/privacy" ? 0.2 : 0.7,
      alternates: { languages: Object.fromEntries(LOCALES.map((x) => [HTML_LANG[x], `${base}/${x}${p}`])) },
    })),
  );
}

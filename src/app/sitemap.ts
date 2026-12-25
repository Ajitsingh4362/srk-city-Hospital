import type { MetadataRoute } from "next";
import { locales, visibleServices } from "@/content/site";
import { contentUpdated } from "@/content/seo";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/services", "/doctors", "/facilities", "/gallery", "/contact", "/first-aid", ...visibleServices().map((s) => `/services/${s.slug}`)];
  return paths.flatMap((p) =>
    locales.map((lang) => ({
      url: `${siteUrl}/${lang}${p}`,
      lastModified: contentUpdated,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
      alternates: { languages: { "hi-IN": `${siteUrl}/hi${p}`, "en-IN": `${siteUrl}/en${p}`, "x-default": `${siteUrl}/en${p}` } },
    })),
  );
}

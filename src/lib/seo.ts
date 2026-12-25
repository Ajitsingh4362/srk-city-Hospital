import type { Metadata } from "next";
import { hospital, locales, type Locale } from "@/content/site";
import { pageSeo, type SeoPath } from "@/content/seo";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export function isLocale(v: string): v is Locale {
  return (locales as string[]).includes(v);
}

/** Builds title, description, canonical, hreflang and share-card data for a page. */
export function pageMeta(lang: Locale, path: SeoPath): Metadata {
  const { title, description } = pageSeo[path];
  // The home title already carries the hospital's name
  const fullTitle = path === "" ? title[lang] : `${title[lang]} | ${hospital.shortName[lang]}`;
  // Listed here because a page's own openGraph block drops the picture inherited from the home page
  const images = [{ url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: `${hospital.name[lang]}, ${hospital.place[lang]}` }];
  return {
    title: { absolute: fullTitle },
    description: description[lang],
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { "hi-IN": `/hi${path}`, "en-IN": `/en${path}`, "x-default": `/en${path}` },
    },
    openGraph: {
      title: fullTitle,
      description: description[lang],
      url: `/${lang}${path}`,
      siteName: hospital.name[lang],
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: description[lang], images },
  };
}

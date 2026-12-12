import type { Metadata } from "next";
import { hospital, locales, type Locale } from "@/content/site";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export function isLocale(v: string): v is Locale {
  return (locales as string[]).includes(v);
}

/** Builds title, description, canonical and hreflang links for a page. */
export function pageMeta(lang: Locale, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { "hi-IN": `/hi${path}`, "en-IN": `/en${path}`, "x-default": `/hi${path}` },
    },
    openGraph: {
      title: `${title} | ${hospital.shortName[lang]}`,
      description,
      url: `/${lang}${path}`,
      siteName: hospital.name[lang],
      locale: lang === "hi" ? "hi_IN" : "en_IN",
      type: "website",
      images: [{ url: "/images/building-front.webp", width: 900, height: 1600 }],
    },
  };
}

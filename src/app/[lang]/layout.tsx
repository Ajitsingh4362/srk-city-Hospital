import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Fraunces, Plus_Jakarta_Sans, Noto_Sans_Devanagari, Noto_Serif_Devanagari } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingActions } from "@/components/floating-actions";
import { RevealObserver, ScrollProgress } from "@/components/motion";
import { hospital, locales, mapLink, visibleDoctors } from "@/content/site";
import { isLocale, siteUrl } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["opsz"] });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600", "700"], variable: "--font-deva" });
const devaDisplay = Noto_Serif_Devanagari({ subsets: ["devanagari"], weight: ["500", "600"], variable: "--font-deva-display" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#0a3f3d" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${hospital.name[lang]} — Dumra, Sitamarhi`, template: `%s | ${hospital.shortName[lang]}` },
    description: hospital.tagline[lang],
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: hospital.name.en,
    alternateName: hospital.name.hi,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    image: `${siteUrl}/images/building-front.webp`,
    telephone: `+91${hospital.phones[0]}`,
    hasMap: mapLink,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Shankar Chowk, Dumra",
      addressLocality: "Sitamarhi",
      addressRegion: "Bihar",
      addressCountry: "IN",
    },
    openingHours: "Mo-Su 00:00-23:59",
    medicalSpecialty: ["Surgery", "Obstetric", "Anesthesia", "Emergency", "Dentistry"],
    employee: visibleDoctors().map((d) => ({ "@type": "Physician", name: d.name.en })),
  };

  return (
    <html lang={lang} className={`${jakarta.variable} ${fraunces.variable} ${deva.variable} ${devaDisplay.variable}`}>
      <body className="font-sans">
        <ScrollProgress />
        <RevealObserver />
        <Header lang={lang} />
        <main className="pb-20 md:pb-0">{children}</main>
        <Footer lang={lang} />
        <FloatingActions lang={lang} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}

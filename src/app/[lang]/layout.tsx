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

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-jakarta" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", axes: ["opsz"] });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "600"], variable: "--font-deva" });
const devaDisplay = Noto_Serif_Devanagari({ subsets: ["devanagari"], weight: ["500"], variable: "--font-deva-display", preload: false });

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
    ...(hospital.email && { email: hospital.email }),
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
    <html lang={lang} suppressHydrationWarning className={`${jakarta.variable} ${fraunces.variable} ${deva.variable} ${devaDisplay.variable}`}>
      <body className="font-sans">
        {/* Show the intro only on the first page of a visit */}
        <script dangerouslySetInnerHTML={{ __html: "try{sessionStorage.srkIntro?document.documentElement.classList.add('no-intro'):sessionStorage.srkIntro=1}catch(e){}" }} />
        <div className="preloader" aria-hidden>
          <div className="flex flex-col items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.png" alt="" width={96} height={87} className="preloader-logo" />
            <svg viewBox="0 0 200 40" className="h-8 w-48 text-coral-500">
              <path d="M0 20 H70 L78 20 L84 6 L92 34 L100 2 L108 38 L114 20 H200" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="preloader-trace" />
            </svg>
          </div>
        </div>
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

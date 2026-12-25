import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Sora, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingActions } from "@/components/floating-actions";
import { RevealObserver, ScrollProgress } from "@/components/motion";
import { hospital, locales } from "@/content/site";
import { hospitalSchema, JsonLd } from "@/lib/schema";
import { isLocale, siteUrl } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-jakarta" });
const sora = Sora({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-sora" });
// 120 KB: downloaded only when a page really shows Hindi text
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "600"], variable: "--font-deva", preload: false });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#0f2557" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${hospital.name[lang]} — ${hospital.place[lang]}`, template: `%s | ${hospital.shortName[lang]}` },
    description: hospital.tagline[lang],
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} suppressHydrationWarning className={`${jakarta.variable} ${sora.variable} ${deva.variable}`}>
      <body className="font-sans">
        <ScrollProgress />
        <RevealObserver />
        <Header lang={lang} />
        <main>{children}</main>
        <Footer lang={lang} />
        <FloatingActions lang={lang} />
        <JsonLd data={hospitalSchema()} />
      </body>
    </html>
  );
}

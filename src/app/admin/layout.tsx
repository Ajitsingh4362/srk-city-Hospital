import type { Metadata, Viewport } from "next";
import { Sora, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "@/admin/admin.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-jakarta" });
const sora = Sora({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sora" });
// 120 KB: downloaded only when a page really shows Hindi text
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: ["400", "600"], variable: "--font-deva", preload: false });

export const metadata: Metadata = {
  title: "Admin Panel",
  robots: { index: false, follow: false },
  // Name and icon when the panel is installed as an app: iPhone uses these two, Android the manifest
  manifest: "/admin.webmanifest",
  appleWebApp: { title: "SRK City" },
  icons: { apple: "/images/apple-touch-icon.png" },
};

const dbUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

export const viewport: Viewport = { themeColor: "#0f2557" };

/** Root layout of the admin panel (separate from the public site's /[lang] layout). */
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${sora.variable} ${deva.variable}`}>
      <head>{dbUrl && <link rel="preconnect" href={dbUrl} crossOrigin="anonymous" />}</head>
      <body>{children}</body>
    </html>
  );
}

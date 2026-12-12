"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X, Siren } from "lucide-react";
import { hospital, telHref, type Locale } from "@/content/site";
import { ui } from "@/content/ui";

const links = ["", "/about", "/services", "/doctors", "/facilities", "/contact"] as const;
const keys = ["home", "about", "services", "doctors", "facilities", "contact"] as const;

export function Header({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const other: Locale = lang === "hi" ? "en" : "hi";
  const switchHref = pathname.replace(/^\/(hi|en)/, `/${other}`) || `/${other}`;
  const isActive = (href: string) =>
    href === "" ? pathname === `/${lang}` : pathname.startsWith(`/${lang}${href}`);

  return (
    <>
      {/* Emergency strip */}
      <div className="bg-teal-950 text-teal-50 text-[13px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-5">
          <p className="flex min-w-0 items-center gap-2">
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex size-full rounded-full bg-coral-500 animate-pulse-ring" />
              <span className="relative inline-flex size-2 rounded-full bg-coral-500" />
            </span>
            <span className="truncate">{ui.emergencyBar[lang]}</span>
          </p>
          <a href={telHref(hospital.emergencyPhone)} className="shrink-0 whitespace-nowrap font-semibold tracking-wide hover:text-white">
            <span className="hidden sm:inline">+91 </span>{hospital.emergencyPhone}
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? "bg-sand/95 shadow-[0_8px_30px_-12px_rgba(14,27,44,0.25)]" : "bg-sand"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3">
          <Link href={`/${lang}`} className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_4px_14px_-4px_rgba(10,63,61,0.35)] ring-2 ring-teal-600/15 sm:size-[60px]">
              <Image src="/images/logo.png" alt="" width={72} height={65} priority className="h-[42px] w-auto sm:h-[52px]" />
            </span>
            <span className="leading-tight">
              <span className="block whitespace-nowrap font-display text-[16px] font-semibold text-teal-900 sm:text-[19px]">
                {hospital.shortName[lang]}
              </span>
              <span className="block whitespace-nowrap text-[10px] uppercase tracking-[0.12em] text-ink-soft sm:text-[11px] sm:tracking-[0.18em]">
                {lang === "hi" ? "एंड रिसर्च सेंटर" : "& Research Center"}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((href, i) => (
              <Link
                key={href}
                href={`/${lang}${href}`}
                className={`rounded-full px-4 py-2 text-[15px] transition ${
                  isActive(href) ? "bg-teal-100 font-semibold text-teal-900" : "text-ink-soft hover:text-teal-900"
                }`}
              >
                {ui.nav[keys[i]][lang]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={switchHref}
              className="rounded-full border border-ink/15 px-3 py-1.5 text-sm font-medium text-ink-soft hover:border-teal-700 hover:text-teal-800"
              aria-label={lang === "hi" ? "Switch to English" : "हिंदी में देखें"}
            >
              {lang === "hi" ? "EN" : "हिं"}
            </Link>
            <Link
              href={`/${lang}/contact#book`}
              className="hidden rounded-full bg-coral-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-coral-500/25 transition hover:bg-coral-600 sm:inline-flex"
            >
              {ui.book[lang]}
            </Link>
            <button
              onClick={() => setOpen((v) => !v)}
              className="rounded-full p-2 text-teal-900 lg:hidden"
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-ink/10 bg-sand px-5 pb-6 pt-2 lg:hidden">
            {links.map((href, i) => (
              <Link
                key={href}
                href={`/${lang}${href}`}
                onClick={() => setOpen(false)}
                className={`block border-b border-ink/5 py-3.5 text-lg ${isActive(href) ? "font-semibold text-teal-800" : ""}`}
              >
                {ui.nav[keys[i]][lang]}
              </Link>
            ))}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a href={telHref(hospital.emergencyPhone)} className="flex items-center justify-center gap-2 rounded-xl bg-alert py-3 font-semibold text-white">
                <Siren className="size-4" /> {ui.emergency[lang]}
              </a>
              <Link href={`/${lang}/contact#book`} onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-xl bg-teal-800 py-3 font-semibold text-white">
                <Phone className="size-4" /> {ui.nav.contact[lang]}
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

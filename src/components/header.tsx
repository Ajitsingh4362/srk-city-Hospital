"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Phone, UserRound, X } from "lucide-react";
import { hospital, telHref, type Locale } from "@/content/site";
import { ui } from "@/content/ui";

const links = ["", "/about", "/services", "/doctors", "/facilities", "/gallery", "/contact"] as const;
const keys = ["home", "about", "services", "doctors", "facilities", "gallery", "contact"] as const;

/** Floating pill header: logo, links, language switch, emergency number and booking. */
export function Header({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Header slides away while scrolling down the page and comes back as soon as the reader scrolls up
  const [tucked, setTucked] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      if (y < 160 || y < last - 6) setTucked(false);
      else if (y > last + 6) setTucked(true);
      if (Math.abs(y - last) > 6) last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A white pill slides under the link being pointed at, and rests under the current page
  const nav = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const pillTo = useCallback((el: HTMLElement | null | undefined) => {
    setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  }, []);
  const pillHome = useCallback(() => pillTo(nav.current?.querySelector<HTMLElement>('[aria-current="page"]')), [pillTo]);
  useEffect(() => {
    pillHome();
    // Fonts can change link widths after the first paint
    document.fonts?.ready.then(pillHome);
  }, [pathname, pillHome]);

  const other: Locale = lang === "hi" ? "en" : "hi";
  const switchHref = pathname.replace(/^\/(hi|en)/, `/${other}`) || `/${other}`;
  const isActive = (href: string) =>
    href === "" ? pathname === `/${lang}` : pathname.startsWith(`/${lang}${href}`);

  return (
    <header className={`sticky top-0 z-40 px-3 pt-3 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] sm:px-4 ${tucked && !open ? "-translate-y-[130%]" : ""}`}>
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full bg-white/85 py-2 pl-3 pr-2 ring-1 ring-ink/[0.06] backdrop-blur-xl transition-shadow duration-300 sm:pl-4 ${
          scrolled ? "shadow-[0_18px_40px_-18px_rgba(15,37,87,0.35)]" : ""
        }`}
      >
        <Link href={`/${lang}`} className="flex min-w-0 items-center gap-2.5">
          <Image src="/images/logo.png" alt="" width={52} height={47} priority className="h-10 w-auto" />
          <span className="leading-tight">
            <span className="block whitespace-nowrap font-display text-[16px] font-semibold text-brand-950 sm:text-[18px]">
              {hospital.shortName[lang]}
            </span>
            <span className="block whitespace-nowrap text-[11px] text-ink-soft">{hospital.place[lang]}</span>
          </span>
        </Link>

        <nav ref={nav} onMouseLeave={pillHome} className="relative hidden items-center gap-0.5 rounded-full bg-sand p-1 xl:flex">
          <span
            aria-hidden
            className={`absolute inset-y-1 rounded-full bg-white shadow-sm transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${pill ? "opacity-100" : "opacity-0"}`}
            style={pill ?? undefined}
          />
          {links.map((href, i) => (
            <Link
              key={href}
              href={`/${lang}${href}`}
              aria-current={isActive(href) ? "page" : undefined}
              onMouseEnter={(e) => pillTo(e.currentTarget)}
              className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[14px] transition-colors ${
                isActive(href) ? "font-semibold text-brand-900" : "text-ink-soft hover:text-brand-900"
              }`}
            >
              {ui.nav[keys[i]][lang]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            href={switchHref}
            className="flex size-10 items-center justify-center rounded-full text-sm font-semibold text-ink-soft ring-1 ring-ink/10 hover:text-brand-800 hover:ring-brand-700"
            aria-label={lang === "hi" ? "Switch to English" : "हिंदी में देखें"}
          >
            {/* System font: saves English visitors the 120 KB Hindi font */}
            {lang === "hi" ? "EN" : <span style={{ fontFamily: "system-ui, sans-serif" }}>हिं</span>}
          </Link>
          {/* Patient dashboard (own layout, outside the /hi and /en site) */}
          <Link
            href="/patient-login"
            title={ui.patientLogin[lang]}
            className="hidden h-10 items-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-semibold text-brand-800 ring-1 ring-ink/10 transition hover:bg-brand-50 hover:ring-brand-700 sm:inline-flex lg:px-4"
          >
            <UserRound className="size-4" />
            <span className="hidden lg:inline">{ui.patientLogin[lang]}</span>
            <span className="sr-only lg:hidden">{ui.patientLogin[lang]}</span>
          </Link>
          <a
            href={telHref(hospital.emergencyPhone)}
            className="hidden items-center gap-2 rounded-full bg-alert/10 px-4 py-2.5 text-sm font-semibold text-alert transition hover:bg-alert hover:text-white md:inline-flex"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-alert animate-pulse-ring" />
              <span className="relative inline-flex size-2 rounded-full bg-alert" />
            </span>
            {hospital.emergencyPhone}
          </a>
          <Link
            href={`/${lang}/contact#book`}
            className="hidden whitespace-nowrap rounded-full bg-brand-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-900 sm:inline-flex"
          >
            {/* Short English label: the header is full at every desktop width */}
            {lang === "en" ? "Book Now" : ui.book[lang]}
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-full bg-brand-50 text-brand-900 xl:hidden"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl rounded-[1.75rem] bg-white p-3 shadow-2xl ring-1 ring-ink/[0.06] xl:hidden">
          <div className="grid gap-1 sm:grid-cols-2">
            {links.map((href, i) => (
              <Link
                key={href}
                href={`/${lang}${href}`}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3.5 text-lg ${isActive(href) ? "bg-brand-50 font-semibold text-brand-900" : "text-ink"}`}
              >
                {ui.nav[keys[i]][lang]}
              </Link>
            ))}
          </div>
          <Link
            href="/patient-login"
            className="mt-2 flex items-center gap-3 rounded-2xl bg-brand-50 px-4 py-3.5 text-lg font-semibold text-brand-900"
          >
            <UserRound className="size-5" />
            <span>
              {ui.patientLogin[lang]}
              <span className="block text-sm font-normal text-ink-soft">
                {lang === "hi" ? "अपनी दवाइयाँ, बिल और रिपोर्ट देखें" : "See your medicines, bills and reports"}
              </span>
            </span>
          </Link>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <a href={telHref(hospital.emergencyPhone)} className="flex items-center justify-center gap-2 rounded-2xl bg-alert py-3.5 font-semibold text-white">
              <Phone className="size-4" /> {ui.emergency[lang]}
            </a>
            <Link href={`/${lang}/contact#book`} onClick={() => setOpen(false)} className="flex items-center justify-center rounded-2xl bg-brand-800 py-3.5 font-semibold text-white">
              {ui.book[lang]}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

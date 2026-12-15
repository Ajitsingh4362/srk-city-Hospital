import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { hospital, mapLink, telHref, visibleServices, waHref, type Locale } from "@/content/site";
import { ui } from "@/content/ui";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ lang }: { lang: Locale }) {
  const year = await currentYear();
  const hi = lang === "hi";
  return (
    <footer className="px-3 pb-24 pt-10 sm:px-4 md:pb-3">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-white ring-1 ring-ink/[0.06] sm:rounded-[2.5rem]">
        {/* Booking strip */}
        <div className="grain relative overflow-hidden bg-brand-900 px-6 py-10 text-white sm:px-12">
          <div className="grid-lines grid-lines-light absolute inset-0" aria-hidden />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="font-display text-[1.75rem] font-semibold leading-tight sm:text-4xl">{ui.sections.ctaTitle[lang]}</p>
              <p className="mt-2 text-brand-50/75">{ui.sections.ctaText[lang]}</p>
            </div>
            <div className="flex w-full flex-wrap gap-3 sm:w-auto">
              <Link href={`/${lang}/contact#book`} className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent-500 px-6 py-3.5 sm:flex-none font-semibold transition hover:bg-accent-600">
                {ui.book[lang]} <ArrowRight className="size-4" />
              </Link>
              <a href={waHref()} target="_blank" rel="noopener" className="rounded-full bg-white/10 px-6 py-3.5 font-semibold ring-1 ring-white/20 transition hover:bg-white hover:text-brand-900">
                {ui.whatsapp[lang]}
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 px-6 py-12 sm:px-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="" width={53} height={48} className="h-12 w-auto" />
              <span className="leading-tight">
                <span className="block font-display text-xl font-semibold text-brand-950">{hospital.shortName[lang]}</span>
                <span className="text-xs text-ink-soft">{hospital.place[lang]}</span>
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft">{ui.footer.about[lang]}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-brand-950">{ui.nav.services[lang]}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              {visibleServices().slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/${lang}/services/${s.slug}`} className="hover:text-brand-800">{s.title[lang]}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-brand-950">{ui.footer.quick[lang]}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
              {(["about", "doctors", "facilities", "gallery", "contact"] as const).map((k) => (
                <li key={k}>
                  <Link href={`/${lang}/${k}`} className="hover:text-brand-800">{ui.nav[k][lang]}</Link>
                </li>
              ))}
              <li>
                <Link href={`/${lang}/first-aid`} className="hover:text-brand-800">{hi ? "प्राथमिक उपचार" : "First aid"}</Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h3 className="text-sm font-semibold text-brand-950">{ui.footer.reach[lang]}</h3>
            <ul className="mt-4 space-y-4 text-sm text-ink-soft">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-500" />
                <a href={mapLink} target="_blank" rel="noopener" className="hover:text-brand-800">{hospital.address[lang]}</a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-500" />
                <span>
                  {hospital.phones.map((p) => (
                    <a key={p} href={telHref(p)} className="block hover:text-brand-800">+91 {p}</a>
                  ))}
                </span>
              </li>
              {hospital.email && (
                <li className="flex gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-accent-500" />
                  <a href={`mailto:${hospital.email}`} className="break-all hover:text-brand-800">{hospital.email}</a>
                </li>
              )}
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent-500" />
                <span>{hospital.hours.emergency[lang]}<br />{hospital.hours.opd[lang]}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized wordmark, cut off by the bottom bar. Sized from the card's own width (cqi) so the
            whole word always fits: "SRK CITY" is about 5.6× as wide as its font size, "एसआरके" about 3.7×. */}
        <div aria-hidden className="@container pointer-events-none select-none overflow-hidden px-6 sm:px-12">
          <p className={`translate-y-[14%] whitespace-nowrap bg-gradient-to-b from-brand-100 via-brand-50 to-white bg-clip-text text-center font-display font-bold leading-[0.85] text-transparent ${hi ? "text-[min(26cqi,20rem)]" : "text-[17cqi]"}`}>
            {hi ? "एसआरके" : "SRK CITY"}
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t border-ink/[0.06] px-6 py-5 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between sm:px-12">
          <p>© {year} {hospital.name[lang]}. {ui.footer.rights[lang]}</p>
          <p>{hospital.address[lang]}</p>
        </div>
      </div>
    </footer>
  );
}

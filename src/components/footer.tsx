import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { hospital, mapLink, telHref, visibleServices, type Locale } from "@/content/site";
import { ui } from "@/content/ui";

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ lang }: { lang: Locale }) {
  const year = await currentYear();
  return (
    <footer className="relative overflow-hidden bg-teal-950 text-teal-50/80">
      <div className="dots absolute inset-0 opacity-60" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-white p-1.5">
              <Image src="/images/logo.png" alt="" width={44} height={40} className="h-10 w-auto" />
            </span>
            <span className="font-display text-lg font-semibold text-white">{hospital.shortName[lang]}</span>
          </div>
          <p className="mt-5 text-sm leading-relaxed">{ui.footer.about[lang]}</p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-500">{ui.nav.services[lang]}</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {visibleServices().slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/${lang}/services/${s.slug}`} className="hover:text-white">{s.title[lang]}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-500">{ui.footer.quick[lang]}</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {(["about", "doctors", "facilities", "contact"] as const).map((k) => (
              <li key={k}>
                <Link href={`/${lang}/${k}`} className="hover:text-white">{ui.nav[k][lang]}</Link>
              </li>
            ))}
            <li>
              <Link href={`/${lang}/first-aid`} className="hover:text-white">{lang === "hi" ? "प्राथमिक उपचार" : "First aid"}</Link>
            </li>
            <li>
              <Link href={`/${lang}/contact#book`} className="hover:text-white">{ui.book[lang]}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-500">{ui.footer.reach[lang]}</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-teal-100" />
              <a href={mapLink} target="_blank" rel="noopener" className="hover:text-white">{hospital.address[lang]}</a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-teal-100" />
              <span>
                {hospital.phones.map((p, i) => (
                  <a key={p} href={telHref(p)} className="hover:text-white">
                    {i > 0 && ", "}+91 {p}
                  </a>
                ))}
              </span>
            </li>
            {hospital.email && (
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-teal-100" />
                <a href={`mailto:${hospital.email}`} className="break-all hover:text-white">{hospital.email}</a>
              </li>
            )}
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-teal-100" />
              <span>
                {hospital.hours.emergency[lang]}
                <br />
                {hospital.hours.opd[lang]}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative select-none overflow-hidden px-5" aria-hidden>
        <p className="mx-auto max-w-7xl translate-y-[18%] font-display text-[22vw] font-semibold leading-none tracking-tighter text-white/[0.04] lg:text-[17rem]">
          SRK City
        </p>
      </div>
      <div className="relative border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-teal-50/50">
          © {year} {hospital.name[lang]}. {ui.footer.rights[lang]}
        </p>
      </div>
    </footer>
  );
}

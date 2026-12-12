import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Doctor, Locale, Service } from "@/content/site";
import { ServiceIcon } from "./icons";
import { ui } from "@/content/ui";

export function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] ${light ? "text-coral-500" : "text-coral-600"}`}>
      <span className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow, title, light, children,
}: { eyebrow: string; title: string; light?: boolean; children?: React.ReactNode }) {
  return (
    <div className="reveal max-w-2xl">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`mt-4 font-display text-4xl font-medium leading-[1.1] sm:text-5xl ${light ? "text-white" : "text-teal-950"}`}>
        {title}
      </h2>
      {children}
    </div>
  );
}

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="relative overflow-hidden bg-teal-900 text-white">
      <div className="dots absolute inset-0" aria-hidden />
      <div className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-teal-600/40 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:py-24">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl animate-rise font-display text-5xl font-medium leading-[1.05] sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-teal-50/80">{lead}</p>
      </div>
    </section>
  );
}

export function ServiceCard({ s, lang }: { s: Service; lang: Locale }) {
  return (
    <Link
      href={`/${lang}/services/${s.slug}`}
      className="spotlight group relative flex w-full flex-col rounded-3xl border border-ink/[0.07] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-teal-600/30 hover:shadow-[0_24px_50px_-24px_rgba(10,63,61,0.35)]"
    >
      <span className="flex size-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-700 group-hover:text-white">
        <ServiceIcon name={s.icon} className="size-7" />
      </span>
      <h3 className="mt-6 text-lg font-semibold text-teal-950">{s.title[lang]}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{s.short[lang]}</p>
      <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-teal-700">
        {ui.learnMore[lang]}
        <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function DoctorCard({ d, lang }: { d: Doctor; lang: Locale }) {
  return (
    <article className="group overflow-hidden rounded-3xl bg-white ring-1 ring-ink/[0.07] transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(10,63,61,0.4)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-teal-100 to-teal-50">
        {d.photo ? (
          <Image
            src={d.photo}
            alt={d.name[lang]}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex size-full items-center justify-center">
            <span className="flex size-36 items-center justify-center rounded-full bg-white font-display text-5xl text-teal-700 shadow-inner">
              {d.initials}
            </span>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-teal-900 backdrop-blur">
          {d.role[lang]}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl font-medium text-teal-950">{d.name[lang]}</h3>
        <p className="mt-1 text-sm font-medium text-coral-600">{d.speciality[lang]}</p>
        <p className="mt-3 text-[13px] leading-relaxed text-ink-soft">{d.degrees}</p>
      </div>
    </article>
  );
}

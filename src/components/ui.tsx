import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import type { Doctor, Locale, Service } from "@/content/site";
import { ServiceIcon } from "./icons";
import { ui } from "@/content/ui";

/**
 * Splits a heading into words that rise one after another out of a mask. Put it inside an
 * element with `split` (animates when a `.reveal` ancestor scrolls into view) or `split-now` (on load).
 */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((w, i) => (
    <Fragment key={i}>
      <span className="word">
        <span style={{ "--w": i } as React.CSSProperties}>{w}</span>
      </span>
      {i < words.length - 1 ? " " : null}
    </Fragment>
  ));
}

/** Small pill label above a heading. */
export function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold ${
        light ? "bg-white/10 text-accent-500 ring-1 ring-white/15" : "bg-accent-100 text-accent-600"
      }`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow, title, light, center, children,
}: { eyebrow: string; title: string; light?: boolean; center?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`reveal max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`split mt-5 font-display text-[2rem] font-semibold leading-[1.15] sm:text-[3.2rem] sm:leading-[1.1] ${light ? "text-white" : "text-brand-950"}`}>
        <SplitWords text={title} />
      </h2>
      {children}
    </div>
  );
}

/** Framed, light header for inner pages, with a breadcrumb and the logo leaf as a watermark. */
export function PageHero({ eyebrow, title, lead, lang }: { eyebrow: string; title: string; lead: string; lang?: Locale }) {
  return (
    <section className="px-3 pt-3 sm:px-4">
      <div className="pointer-zone relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-50 via-white to-accent-100/60 ring-1 ring-brand-600/10 sm:rounded-[2.5rem]">
        <div className="grid-lines absolute inset-0" aria-hidden />
        <div className="pointer-glow absolute inset-0" aria-hidden />
        <div className="aurora-a absolute -left-20 top-0 size-72 rounded-full bg-accent-500/10 blur-3xl" aria-hidden />
        <div className="depth absolute -right-16 -top-10" style={{ "--depth": -22 } as React.CSSProperties} aria-hidden>
          <Image src="/images/logo.png" alt="" width={512} height={462} className="float-slower h-72 w-auto rotate-12 opacity-[0.07] grayscale sm:h-[26rem]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-10 sm:pb-20 sm:pt-16">
          {lang && (
            <p className="mb-6 flex items-center gap-1.5 text-sm text-ink-soft">
              <Link href={`/${lang}`} className="hover:text-brand-800">{ui.nav.home[lang]}</Link>
              <ChevronRight className="size-3.5" />
              <span className="text-brand-900">{eyebrow}</span>
            </p>
          )}
          {!lang && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="split-now mt-4 max-w-3xl font-display text-[2.4rem] font-semibold leading-[1.1] sm:leading-[1.05] text-brand-950 sm:text-6xl"><SplitWords text={title} /></h1>
          <p className="mt-5 max-w-2xl text-base text-ink-soft sm:mt-6 sm:text-lg">{lead}</p>
        </div>
      </div>
    </section>
  );
}

export function ServiceCard({ s, lang }: { s: Service; lang: Locale }) {
  return (
    <Link
      href={`/${lang}/services/${s.slug}`}
      className="spotlight group relative flex w-full flex-col rounded-[1.75rem] bg-white p-6 ring-1 ring-ink/[0.07] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(15,37,87,0.35)] hover:ring-brand-600/25"
    >
      <div className="flex items-start justify-between">
        <span className="flex size-12 items-center justify-center rounded-full bg-accent-100 text-accent-600 transition duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-accent-500 group-hover:text-white">
          <ServiceIcon name={s.icon} className="size-6" />
        </span>
        <span className="flex size-10 items-center justify-center rounded-full ring-1 ring-ink/10 transition group-hover:bg-brand-800 group-hover:text-white group-hover:ring-brand-800">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <h3 className="mt-6 text-lg font-semibold text-brand-950">{s.title[lang]}</h3>
      <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{s.short[lang]}</p>
      <ul className="mt-5 flex flex-wrap gap-1.5">
        {s.treats.slice(0, 3).map((x) => (
          <li key={x.en} className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-brand-900">{x[lang]}</li>
        ))}
      </ul>
    </Link>
  );
}

/** Stand-in portrait for a doctor without a photo: initials on the brand colour with the logo leaf. */
export function DoctorAvatar({ d, size = "md" }: { d: Doctor; size?: "md" | "lg" }) {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950">
      <div className="dots absolute inset-0" aria-hidden />
      <Image src="/images/logo.png" alt="" width={512} height={462} className="absolute -bottom-10 -right-10 h-64 w-auto opacity-[0.12] grayscale invert" aria-hidden />
      <div className="relative flex flex-col items-center gap-4 text-center">
        <span className={`flex items-center justify-center rounded-full bg-white font-display font-semibold text-brand-800 ring-[6px] ring-accent-500/80 ${size === "lg" ? "size-40 text-6xl" : "size-28 text-4xl"}`}>
          {d.initials}
        </span>
        <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white/90 ring-1 ring-white/15">{d.short}</span>
      </div>
    </div>
  );
}

/** Degree badges from a "M.B.B.S. · M.S. · ..." string. */
export function DegreeBadges({ degrees, light }: { degrees: string; light?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {degrees.split("·").map((x) => x.trim()).filter(Boolean).map((x) => (
        <li
          key={x}
          className={`rounded-lg px-2.5 py-1 text-xs font-bold tracking-wide ${light ? "bg-white/10 text-white ring-1 ring-white/20" : "bg-brand-50 text-brand-800 ring-1 ring-brand-600/15"}`}
        >
          {x}
        </li>
      ))}
    </ul>
  );
}

export function DoctorCard({ d, lang }: { d: Doctor; lang: Locale }) {
  return (
    <article className="group flex h-full flex-col gap-3 rounded-[1.75rem] bg-white p-3 sm:flex-row sm:gap-5 sm:p-4 ring-1 ring-ink/[0.07]">
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-2xl sm:w-40">
        {d.photo ? (
          <Image src={d.photo} alt={d.name[lang]} fill sizes="(min-width: 640px) 160px, 90vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.05]" />
        ) : (
          <DoctorAvatar d={d} />
        )}
      </div>
      <div className="flex flex-col justify-center px-2 py-2 sm:pl-0">
        <p className="text-xs font-semibold text-accent-600">{d.role[lang]}</p>
        <h3 className="mt-1 font-display text-2xl font-semibold text-brand-950">{d.name[lang]}</h3>
        <p className="mt-1 text-sm text-ink-soft">{d.speciality[lang]}</p>
        <div className="mt-4"><DegreeBadges degrees={d.degrees} /></div>
      </div>
    </article>
  );
}

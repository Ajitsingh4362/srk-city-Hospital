import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, MapPin, Phone, Plus, ShieldCheck } from "lucide-react";
import {
  faqs, hospital, mapEmbed, mapLink, services, stats, telHref, visibleDoctors, visibleServices, waHref, whyUs,
} from "@/content/site";
import { ui } from "@/content/ui";
import { DoctorCard, Eyebrow, SectionHead, ServiceCard } from "@/components/ui";
import { isLocale, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return { ...pageMeta(lang, "", hospital.name[lang], hospital.tagline[lang]), title: { absolute: `${hospital.name[lang]} — ${lang === "hi" ? "डुमरा, सीतामढ़ी" : "Dumra, Sitamarhi"}` } };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const s = ui.sections;
  const featured = visibleServices().filter((x) => x.featured);
  const maternity = services.find((x) => x.slug === "maternity-delivery")!;
  const lead = visibleDoctors()[1];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute -left-40 top-20 size-[36rem] rounded-full bg-teal-100/70 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-10 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-teal-800 ring-1 ring-ink/5">
              <MapPin className="size-4 text-coral-500" /> {ui.hero.eyebrow[lang]}
            </span>
            <h1 className="mt-7 font-display text-[3.4rem] font-medium leading-[1.02] text-teal-950 sm:text-7xl">
              {ui.hero.title1[lang]}
              <br />
              <em className="font-normal italic text-teal-700">{ui.hero.title2[lang]}</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">{ui.hero.sub[lang]}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={`/${lang}/contact#book`}
                className="inline-flex items-center gap-2 rounded-full bg-coral-500 px-7 py-4 font-semibold text-white shadow-xl shadow-coral-500/25 transition hover:bg-coral-600"
              >
                {ui.book[lang]} <ArrowRight className="size-4" />
              </Link>
              <a
                href={telHref(hospital.emergencyPhone)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-teal-900 ring-1 ring-ink/10 transition hover:ring-teal-700"
              >
                <Phone className="size-4 text-alert" /> {ui.emergency[lang]}: {hospital.emergencyPhone}
              </a>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
              {[hospital.hours.emergency[lang], lang === "hi" ? "आईसीयू व वेंटिलेटर" : "ICU & ventilator", lang === "hi" ? "पैथोलॉजी लैब" : "In-house pathology"].map((x) => (
                <li key={x} className="flex items-center gap-2"><Check className="size-4 text-teal-600" /> {x}</li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[12rem] rounded-b-[2.5rem] shadow-[0_40px_80px_-30px_rgba(6,42,41,0.5)]">
              <Image
                src="/images/building-front.webp"
                alt={hospital.name[lang]}
                fill
                priority
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover object-[50%_35%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/50 via-transparent" />
            </div>
            <div className="absolute -left-4 bottom-10 flex items-center gap-3 rounded-2xl bg-white p-4 pr-6 shadow-2xl sm:-left-10">
              <span className="relative flex size-11 items-center justify-center rounded-full bg-coral-100 text-alert">
                <span className="absolute inset-0 rounded-full bg-coral-500/30 animate-pulse-ring" />
                <Plus className="size-5" strokeWidth={3} />
              </span>
              <span>
                <span className="block font-display text-2xl font-semibold leading-none text-teal-950">24×7</span>
                <span className="text-xs text-ink-soft">{ui.hero.badge[lang]}</span>
              </span>
            </div>
            {lead?.photo && (
              <div className="absolute -right-2 top-14 hidden items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-xl backdrop-blur sm:flex">
                <Image src={lead.photo} alt="" width={44} height={44} className="size-11 rounded-full object-cover object-top" />
                <span className="leading-tight">
                  <span className="block text-sm font-semibold text-teal-950">{lead.name[lang]}</span>
                  <span className="text-xs text-ink-soft">MBBS · DA (PMCH)</span>
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="relative mx-auto max-w-7xl px-5 pb-6">
          <dl className="grid grid-cols-2 divide-ink/10 overflow-hidden rounded-3xl bg-teal-900 text-white lg:grid-cols-4 lg:divide-x">
            {stats.map((st) => (
              <div key={st.value} className="p-7 sm:p-8">
                <dt className="font-display text-4xl font-medium text-coral-500">{st.value}</dt>
                <dd className="mt-2 text-sm text-teal-50/75">{st.label[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow={s.servicesEyebrow[lang]} title={s.servicesTitle[lang]} />
          <Link href={`/${lang}/services`} className="inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900">
            {ui.viewAll[lang]} <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((x) => <ServiceCard key={x.slug} s={x} lang={lang} />)}
        </div>
      </section>

      {/* MATERNITY SPOTLIGHT */}
      <section className="relative overflow-hidden bg-teal-950 text-white">
        <div className="dots absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2">
          <div className="relative lg:order-2">
            <div className="relative mx-auto flex aspect-square max-w-md items-center justify-center rounded-full border border-white/10">
              <div className="absolute inset-8 rounded-full border border-white/10" />
              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-teal-700 to-teal-900 shadow-2xl" />
              <div className="relative text-center">
                <Baby className="mx-auto size-16 text-coral-500" strokeWidth={1.4} />
                <p className="mt-4 font-display text-7xl font-medium">24<span className="text-coral-500">×</span>7</p>
                <p className="mt-2 text-teal-50/70">{lang === "hi" ? "लेबर रूम व ऑपरेशन थिएटर" : "Labour room & operation theatre"}</p>
              </div>
              {[
                { t: lang === "hi" ? "नॉर्मल डिलीवरी" : "Normal delivery", c: "left-0 top-16" },
                { t: lang === "hi" ? "सिजेरियन" : "Cesarean", c: "right-0 top-1/3" },
                { t: lang === "hi" ? "आईसीयू बैकअप" : "ICU backup", c: "bottom-12 left-6" },
              ].map((b) => (
                <span key={b.t} className={`absolute ${b.c} rounded-full bg-white px-4 py-2 text-sm font-semibold text-teal-950 shadow-xl`}>
                  {b.t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow light>{s.maternityEyebrow[lang]}</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.1] sm:text-5xl">{s.maternityTitle[lang]}</h2>
            <p className="mt-6 text-lg leading-relaxed text-teal-50/75">{s.maternityText[lang]}</p>
            <ul className="mt-8 space-y-3">
              {maternity.points.map((p) => (
                <li key={p.en} className="flex items-start gap-3">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-coral-500"><Check className="size-3" strokeWidth={3} /></span>
                  {p[lang]}
                </li>
              ))}
            </ul>
            <Link href={`/${lang}/services/${maternity.slug}`} className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-teal-950 transition hover:bg-coral-100">
              {ui.learnMore[lang]} <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow={s.whyEyebrow[lang]} title={s.whyTitle[lang]} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => (
            <div key={w.title.en} className="bg-sand p-8 transition hover:bg-white">
              <span className="font-display text-5xl font-light text-coral-500/80">0{i + 1}</span>
              <h3 className="mt-6 text-lg font-semibold text-teal-950">{w.title[lang]}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{w.text[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DOCTORS */}
      <section className="bg-sand-dark/60 py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow={s.doctorsEyebrow[lang]} title={s.doctorsTitle[lang]} />
            <Link href={`/${lang}/doctors`} className="inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900">
              {ui.viewAll[lang]} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDoctors().map((d) => <DoctorCard key={d.slug} d={d} lang={lang} />)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionHead eyebrow={s.faqEyebrow[lang]} title={s.faqTitle[lang]} />
          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-teal-50 p-5 text-sm text-teal-900">
            <ShieldCheck className="size-5 shrink-0 text-teal-700" />
            {ui.pages.missionText[lang]}
          </div>
        </div>
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {faqs.map((f) => (
            <details key={f.q.en} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-teal-950">
                {f.q[lang]}
                <Plus className="size-5 shrink-0 text-coral-500 transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 leading-relaxed text-ink-soft">{f.a[lang]}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA + MAP */}
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="grid overflow-hidden rounded-[2rem] bg-coral-500 text-white lg:grid-cols-2">
          <div className="p-10 sm:p-14">
            <h2 className="font-display text-4xl font-medium leading-tight sm:text-5xl">{s.ctaTitle[lang]}</h2>
            <p className="mt-5 max-w-md text-lg text-white/85">{s.ctaText[lang]}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={waHref()} target="_blank" rel="noopener" className="rounded-full bg-white px-6 py-3.5 font-semibold text-coral-600 transition hover:bg-teal-950 hover:text-white">
                {ui.whatsapp[lang]}
              </a>
              <a href={telHref(hospital.phones[0])} className="rounded-full bg-teal-950 px-6 py-3.5 font-semibold transition hover:bg-teal-900">
                {ui.callNow[lang]}
              </a>
            </div>
            <a href={mapLink} target="_blank" rel="noopener" className="mt-10 flex items-start gap-3 text-white/90 hover:text-white">
              <MapPin className="mt-1 size-5 shrink-0" />
              <span>{hospital.address[lang]}<br /><span className="text-sm underline underline-offset-4">{ui.directions[lang]}</span></span>
            </a>
          </div>
          <iframe
            title={s.visitTitle[lang]}
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="min-h-80 w-full border-0 grayscale-[40%]"
          />
        </div>
      </section>
    </>
  );
}

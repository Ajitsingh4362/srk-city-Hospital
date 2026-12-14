import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Baby, Check, HeartPulse, Stethoscope, MapPin, Phone, Plus, ShieldCheck, Siren } from "lucide-react";
import { EcgLine, ServiceMarquee } from "@/components/decor";
import { LiveStatus, RotatingWords } from "@/components/live";
import { HealthTools } from "@/components/health-tools";
import { Breathe } from "@/components/calm";
import { Aurora, Wave } from "@/components/soft";
import { SeasonalCare } from "@/components/season";
import {
  faqs, hospital, journey, mapEmbed, visibleConcerns, mapLink, services, stats, telHref, visibleDoctors, visibleServices, waHref, whyUs,
} from "@/content/site";
import { ui } from "@/content/ui";
import { DoctorCard, Eyebrow, SectionHead, ServiceCard } from "@/components/ui";
import { isLocale, pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";

// One illustration per patient-journey step, in the same order as `journey`
const JOURNEY_ART = [
  "/images/journey-call.svg",
  "/images/journey-consult.svg",
  "/images/journey-treatment.svg",
  "/images/journey-recovery.svg",
];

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
      <section className="anim-zone relative overflow-hidden bg-[linear-gradient(135deg,#fff2e8_0%,#fdf6ee_38%,#e6f6f0_72%,#e2f1fb_100%)]">
        <Aurora specks={6} tone="sunrise" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-8 sm:gap-14 sm:pb-20 sm:pt-10 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
          <div className="animate-rise">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-teal-800 shadow-sm ring-1 ring-teal-600/15">
                <MapPin className="size-4 text-coral-500" /> {ui.hero.eyebrow[lang]}
              </span>
            </div>
            <h1 className="mt-7 font-display text-[3.4rem] font-medium leading-[1.02] text-teal-950 sm:text-7xl">
              <span className="relative inline-block">
                {ui.hero.title1[lang]}
                <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="swoosh absolute -bottom-3 left-0 h-4 w-full" aria-hidden>
                  <defs>
                    <linearGradient id="swoosh" x1="0" x2="1">
                      <stop offset="0" stopColor="#ee6c4d" />
                      <stop offset="1" stopColor="#f6b443" />
                    </linearGradient>
                  </defs>
                  <path d="M4 16 C 70 4, 160 2, 296 12" fill="none" stroke="url(#swoosh)" strokeWidth="7" strokeLinecap="round" pathLength={1} />
                </svg>
              </span>
              <br />
              <em className="font-normal not-italic"><RotatingWords words={ui.hero.rotating[lang]} /></em>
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
            <ul className="mt-8 flex flex-wrap sm:mt-10 gap-x-6 gap-y-2 text-sm text-ink-soft">
              {[hospital.hours.emergency[lang], lang === "hi" ? "आईसीयू व वेंटिलेटर" : "ICU & ventilator", lang === "hi" ? "पैथोलॉजी लैब" : "In-house pathology"].map((x, i) => (
                <li key={x} className="flex items-center gap-2 text-ink">
                  <span className={`flex size-5 items-center justify-center rounded-full text-white ${["bg-teal-600", "bg-coral-500", "bg-[#e9a23b]"][i]}`}>
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-6 sm:mt-8"><LiveStatus lang={lang} /></div>
            <EcgLine className="mt-6 hidden h-12 w-full max-w-md text-coral-500 sm:block" />
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="blob absolute -inset-6 bg-gradient-to-br from-[#8fdcc9] via-[#ffe3a8] to-[#ffb39c] opacity-80" aria-hidden />
            {/* Cheerful floating icons */}
            {[
              { Icon: HeartPulse, c: "bg-coral-500 left-[-1.75rem] top-[30%] float-slower" },
              { Icon: Baby, c: "bg-[#e9a23b] right-[-1.25rem] top-[55%] float-slow" },
              { Icon: Stethoscope, c: "bg-teal-600 left-[38%] -top-5 float-slow" },
            ].map(({ Icon, c }, i) => (
              <span key={i} className={`absolute z-10 hidden size-12 items-center justify-center rounded-2xl text-white shadow-lg ring-4 ring-white/70 sm:flex ${c}`} aria-hidden>
                <Icon className="size-6" strokeWidth={1.8} />
              </span>
            ))}
            <div className="relative aspect-[5/4] overflow-hidden rounded-t-[7rem] rounded-b-[2rem] sm:aspect-[4/5] sm:rounded-t-[12rem] sm:rounded-b-[2.5rem] shadow-[0_40px_80px_-30px_rgba(6,42,41,0.5)]">
              <Image
                src="/images/building-front.webp"
                alt={hospital.name[lang]}
                fill
                priority
                sizes="(min-width: 1024px) 560px, 90vw"
                className="object-cover object-[50%_35%]"
                data-parallax="0.06"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/30 via-transparent" />
            </div>
            <div className="float-slow absolute -left-4 bottom-10 flex items-center gap-3 rounded-2xl bg-white p-4 pr-6 shadow-2xl sm:-left-10">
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
              <div className="float-slower absolute -right-2 top-14 hidden items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-xl backdrop-blur sm:flex">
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

      {/* MARQUEE */}
      <div className="anim-zone mt-16"><ServiceMarquee lang={lang} /></div>

      {/* CONCERN FINDER */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:pt-24">
        <div className="reveal rounded-[2rem] bg-white p-8 ring-1 ring-ink/[0.07] sm:p-12">
          <p className="font-display text-3xl text-teal-950 sm:text-4xl">
            {lang === "hi" ? "आपको क्या परेशानी है?" : "What brings you in today?"}
          </p>
          <p className="mt-2 text-ink-soft">
            {lang === "hi" ? "अपनी समस्या चुनें — हम सही विभाग तक ले चलेंगे।" : "Pick your concern — we'll take you to the right department."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {visibleConcerns().map((c) => (
              <Link
                key={c.slug + c.label.en}
                href={`/${lang}/services/${c.slug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-ink/10 bg-sand px-5 py-3 text-[15px] font-medium text-teal-950 transition hover:-translate-y-0.5 hover:border-teal-700 hover:bg-teal-800 hover:text-white"
              >
                {c.label[lang]}
                <ArrowRight className="size-4 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow={s.servicesEyebrow[lang]} title={s.servicesTitle[lang]} />
          <Link href={`/${lang}/services`} className="inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900">
            {ui.viewAll[lang]} <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-14 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((x, i) => (
            <div key={x.slug} className="reveal flex w-[78%] shrink-0 snap-start sm:w-auto" style={{ "--d": `${(i % 4) * 90}ms` } as React.CSSProperties}>
              <ServiceCard s={x} lang={lang} />
            </div>
          ))}
        </div>
      </section>

      {/* MATERNITY SPOTLIGHT */}
      <Wave fill="#062a29" className="mt-8" />
      <section className="anim-zone relative -mt-px overflow-hidden bg-teal-950 text-white">
        <div className="dots absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:py-24 lg:grid-cols-2">
          <div className="relative lg:order-2">
            <div className="relative mx-auto flex aspect-square max-w-md items-center justify-center rounded-full border border-white/10">
              <div className="absolute inset-8 rounded-full border border-white/10" />
              {/* Mother-and-newborn illustration (designed in Figma) in a warm locket */}
              <div className="absolute inset-12 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_35%,#fff7ef_0%,#fde4dc_60%,#f9cdbd_100%)] shadow-2xl sm:inset-16">
                <div className="float-slower absolute inset-x-[10%] bottom-0 top-[7%]">
                  <Image
                    src="/images/maternity-illustration.svg"
                    alt={lang === "hi" ? "नवजात शिशु को गोद में लिए माँ" : "A mother holding her newborn baby"}
                    fill
                    sizes="(min-width: 1024px) 360px, 70vw"
                    className="object-contain object-bottom"
                  />
                </div>
              </div>
              <span className="absolute bottom-2 right-6 flex items-center gap-2 rounded-2xl bg-coral-500 px-4 py-2.5 text-white shadow-xl sm:bottom-6 sm:right-2">
                <span className="font-display text-2xl font-medium leading-none">24×7</span>
                <span className="text-xs leading-tight opacity-90">{lang === "hi" ? <>लेबर रूम व<br />ऑपरेशन थिएटर</> : <>Labour room &<br />operation theatre</>}</span>
              </span>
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

      <Wave fill="#062a29" flip className="-mt-px" />

      {/* PATIENT JOURNEY */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:pt-24">
        <SectionHead
          eyebrow={lang === "hi" ? "कैसे काम करते हैं" : "How it works"}
          title={lang === "hi" ? "पहली कॉल से पूरी रिकवरी तक" : "From first call to full recovery"}
        />
        <ol className="relative mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-10 md:gap-6 lg:grid-cols-4">
          {journey.map((j, i) => (
            <li key={j.title.en} className="reveal group relative grid grid-cols-[7.5rem_1fr] items-center gap-4 sm:block" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
              {/* Step illustration (designed in Figma) */}
              <div className={`relative aspect-square overflow-hidden rounded-3xl sm:aspect-[5/4] sm:rounded-[2rem] ${i % 2 ? "bg-[radial-gradient(circle_at_50%_40%,#fff4ec_0%,#fde4dc_100%)]" : "bg-[radial-gradient(circle_at_50%_40%,#f3fbf8_0%,#dcefe8_100%)]"}`}>
                <Image
                  src={JOURNEY_ART[i]}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 120px"
                  className="object-contain object-bottom px-2 pt-2 transition sm:px-6 sm:pt-5 duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <span className="absolute left-2 top-2 flex size-8 items-center justify-center rounded-full bg-teal-800 font-display text-sm text-white ring-4 ring-sand sm:relative sm:left-auto sm:top-auto sm:-mt-7 sm:ml-6 sm:size-14 sm:text-xl sm:ring-8">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-teal-950 sm:mt-6">{j.title[lang]}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-soft sm:mt-2">{j.text[lang]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* WHY US */}
      <section className="anim-zone relative isolate mx-auto max-w-7xl px-5 py-16 sm:py-24">
        {/* Hospital seal as a faint, slowly turning watermark */}
        {/* Clipped to the section on phones and tablets so the page never scrolls sideways */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden lg:overflow-visible" aria-hidden>
          <div className="absolute -right-20 top-2 sm:-right-10 sm:top-4 lg:-right-24 lg:-top-6">
            <div className="seal-watermark size-[15rem] bg-teal-700 opacity-[0.06] sm:size-[22rem] sm:opacity-[0.07] lg:size-[30rem]" />
          </div>
        </div>
        <SectionHead eyebrow={s.whyEyebrow[lang]} title={s.whyTitle[lang]} />
        <div className="mt-10 sm:mt-14 grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => (
            <div key={w.title.en} className="reveal bg-sand p-6 transition hover:bg-white sm:p-8" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
              <span className="font-display text-3xl font-light text-coral-500/80 sm:text-5xl">0{i + 1}</span>
              <h3 className="mt-3 sm:mt-6 text-lg font-semibold text-teal-950">{w.title[lang]}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{w.text[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HEALTH TOOLS */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:pb-24">
        <HealthTools lang={lang} />
      </section>

      {/* EMERGENCY BAND */}
      <section className="anim-zone relative overflow-hidden bg-gradient-to-br from-[#b4232f] via-alert to-coral-600 text-white">
        <EcgLine className="absolute inset-x-0 bottom-0 h-24 w-full text-white/30" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-5 py-20 lg:flex-row lg:items-center">
          <div className="reveal">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
              <Siren className="size-5" /> {ui.emergency[lang]} · 24×7
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-medium leading-tight sm:text-6xl">
              {lang === "hi" ? "इमरजेंसी में एक पल भी न गँवाएँ।" : "In an emergency, don't lose a minute."}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/85">
              {lang === "hi"
                ? "दुर्घटना, प्रसव पीड़ा, सीने में दर्द या साँस की तकलीफ़ — सीधे कॉल करें, एम्बुलेंस और टीम तैयार है।"
                : "Accident, labour pain, chest pain or breathlessness — call us directly; the ambulance and team are ready."}
            </p>
            <Link href={`/${lang}/first-aid`} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-alert">
              {lang === "hi" ? "पहुँचने तक क्या करें? प्राथमिक उपचार देखें" : "What to do until you reach us? First aid"} <ArrowRight className="size-4" />
            </Link>
          </div>
          <a
            href={telHref(hospital.emergencyPhone)}
            className="reveal group flex items-center gap-5 rounded-[2rem] bg-white p-4 pr-8 text-alert shadow-2xl transition hover:scale-[1.02]"
          >
            <span className="relative flex size-16 items-center justify-center rounded-full bg-alert text-white">
              <span className="absolute inset-0 rounded-full bg-alert/40 animate-pulse-ring" />
              <Phone className="relative size-7" />
            </span>
            <span>
              <span className="block text-sm font-medium text-ink-soft">{ui.callNow[lang]}</span>
              <span className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{hospital.emergencyPhone}</span>
            </span>
          </a>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="bg-sand-dark/60 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow={s.doctorsEyebrow[lang]} title={s.doctorsTitle[lang]} />
            <Link href={`/${lang}/doctors`} className="inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900">
              {ui.viewAll[lang]} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-14 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDoctors().map((d, i) => (
              <div key={d.slug} className="reveal w-[78%] shrink-0 snap-start sm:w-auto" style={{ "--d": `${i * 120}ms` } as React.CSSProperties}>
                <DoctorCard d={d} lang={lang} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A MOMENT OF CALM */}
      <section className="anim-zone relative overflow-hidden bg-gradient-to-b from-sand via-[#eaf5f2] to-sand py-20 sm:py-28">
        <Aurora className="opacity-70" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
          <div className="reveal text-center lg:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-700">
              {lang === "hi" ? "एक पल रुकिए" : "Pause for a moment"}
            </p>
            <h2 className="mt-5 font-display text-4xl font-normal leading-[1.2] text-teal-950 sm:text-5xl">
              {lang === "hi" ? <>चिंता स्वाभाविक है।<br /><span className="italic text-teal-700">आप अकेले नहीं हैं।</span></> : <>Worry is natural.<br /><span className="italic text-teal-700">You are not alone.</span></>}
            </h2>
            <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-ink-soft lg:mx-0">
              {lang === "hi"
                ? "बीमारी में सबसे ज़्यादा ज़रूरत भरोसे की होती है। हमारे डॉक्टर और नर्सें दिन-रात आपके और आपके परिवार के साथ हैं — हर सवाल का धैर्य से जवाब, हर कदम पर साथ।"
                : "In illness, what you need most is someone to trust. Our doctors and nurses are with you and your family day and night — answering every question patiently, beside you at every step."}
            </p>
            <p className="mt-8 text-sm text-ink-soft">
              {lang === "hi" ? "गोले के साथ साँस लें — बस एक मिनट।" : "Breathe with the circle — just one minute."}
            </p>
          </div>
          <div className="reveal"><Breathe lang={lang} /></div>
        </div>
      </section>

      {/* SEASONAL CARE */}
      <section className="mx-auto max-w-7xl px-5 pt-16 sm:pt-24">
        <SeasonalCare lang={lang} />
      </section>

      {/* FAQ */}
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1fr_1.4fr]">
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
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:pb-24">
        <div className="reveal grid overflow-hidden rounded-[2rem] bg-teal-950 text-white lg:grid-cols-2">
          <div className="p-10 sm:p-14">
            <h2 className="font-display text-4xl font-medium leading-tight sm:text-5xl">{s.ctaTitle[lang]}</h2>
            <p className="mt-5 max-w-md text-lg text-white/85">{s.ctaText[lang]}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={waHref()} target="_blank" rel="noopener" className="rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white transition hover:brightness-110">
                {ui.whatsapp[lang]}
              </a>
              <a href={telHref(hospital.phones[0])} className="rounded-full bg-coral-500 px-6 py-3.5 font-semibold transition hover:bg-coral-600">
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
            className="h-full min-h-80 w-full border-0 grayscale-[40%]"
          />
        </div>
      </section>
    </>
  );
}

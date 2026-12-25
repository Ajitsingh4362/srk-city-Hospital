import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MapPin, Phone, Plus } from "lucide-react";
import { hospital, locales, telHref, visibleServices } from "@/content/site";
import { ui } from "@/content/ui";
import { ServiceIcon } from "@/components/icons";
import { AppointmentForm } from "@/components/appointment-form";
import { Eyebrow, ServiceCard, SplitWords } from "@/components/ui";
import { serviceFaqs, relatedServices } from "@/content/service-faqs";
import type { SeoPath } from "@/content/seo";
import { breadcrumbSchema, faqSchema, JsonLd, serviceSchema } from "@/lib/schema";
import { isLocale, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((lang) => visibleServices().map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  const s = visibleServices().find((x) => x.slug === slug);
  if (!isLocale(lang) || !s) return {};
  return pageMeta(lang, `/services/${slug}` as SeoPath);
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  const s = visibleServices().find((x) => x.slug === slug);
  if (!isLocale(lang) || !s) notFound();
  const questions = serviceFaqs[slug] ?? [];
  const others = (relatedServices[slug] ?? []).flatMap((x) => visibleServices().find((o) => o.slug === x) ?? []);
  const town = lang === "hi" ? "सीतामढ़ी में" : "in Sitamarhi";

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [ui.nav.services[lang], "/services"], [s.title[lang], `/services/${s.slug}`])} />
      <JsonLd data={serviceSchema(lang, s)} />
      {questions.length > 0 && <JsonLd data={faqSchema(lang, questions)} />}
      <section className="px-3 pt-3 sm:px-4">
        <div className="pointer-zone relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-50 via-white to-accent-100/60 ring-1 ring-brand-600/10 sm:rounded-[2.5rem]">
          <div className="grid-lines absolute inset-0" aria-hidden />
          <div className="pointer-glow absolute inset-0" aria-hidden />
          <div className="depth absolute -right-10 -top-6" style={{ "--depth": -24 } as React.CSSProperties} aria-hidden>
            <ServiceIcon name={s.icon} className="float-slow size-80 text-brand-600/[0.06]" />
          </div>
          <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12">
            <Link href={`/${lang}/services`} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink-soft ring-1 ring-ink/10 hover:text-brand-800">
              <ArrowLeft className="size-4" /> {ui.pages.servicesTitle[lang]}
            </Link>
            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
              <span className="relative flex size-20 shrink-0 items-center justify-center rounded-full bg-accent-500 text-white shadow-lg shadow-accent-500/30">
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-accent-500/40" aria-hidden />
                <ServiceIcon name={s.icon} className="relative size-10" />
              </span>
              <div>
                <h1 className="split-now font-display text-5xl font-semibold leading-tight text-brand-950 sm:text-6xl">
                  {lang === "hi" && <span className="mb-1 block text-2xl text-brand-700 sm:text-3xl">{town} </span>}
                  <SplitWords text={s.title[lang]} />
                  {lang === "en" && <span className="mt-1 block text-2xl text-brand-700 sm:text-3xl"> {town}</span>}
                </h1>
                <p className="mt-3 text-lg text-ink-soft">{s.short[lang]}</p>
                <p className="mt-3 flex items-start gap-2 text-ink-soft">
                  <MapPin className="mt-1 size-4 shrink-0 text-accent-500" /> {hospital.shortName[lang]}, {hospital.address[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.3fr_1fr]">
        <div>
          {s.image && (
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-[2rem]">
              <Image src={s.image} alt={s.title[lang]} fill priority sizes="(min-width: 1024px) 680px, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 via-transparent" />
            </div>
          )}
          <p className="text-xl leading-relaxed text-ink">{s.body[lang]}</p>
          <h2 className="mt-12 font-display text-3xl text-brand-950">{ui.pages.weTreat[lang]}</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {s.treats.map((x) => (
              <li key={x.en} className="rounded-full bg-brand-50 px-5 py-2.5 font-medium text-brand-900 ring-1 ring-brand-600/15">
                {x[lang]}
              </li>
            ))}
          </ul>
          <h2 className="mt-12 font-display text-3xl text-brand-950">{ui.pages.whatWeOffer[lang]}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {s.points.map((p) => (
              <li key={p.en} className="flex items-start gap-3 rounded-2xl bg-white p-5 ring-1 ring-ink/[0.07]">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {p[lang]}
              </li>
            ))}
          </ul>
          {questions.length > 0 && (
            <>
              <h2 className="mt-12 font-display text-3xl text-brand-950">{ui.pages.questions[lang]}</h2>
              <div className="mt-6 space-y-3">
                {questions.map((f, i) => (
                  <details key={f.q.en} open={i === 0} className="group rounded-2xl bg-white p-5 ring-1 ring-ink/[0.07] open:ring-brand-600/25">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-brand-950">
                      <h3>{f.q[lang]}</h3>
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-600 transition group-open:rotate-45">
                        <Plus className="size-4" />
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-ink-soft">{f.a[lang]}</p>
                  </details>
                ))}
              </div>
            </>
          )}
          <a href={telHref(hospital.emergencyPhone)} className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-accent-100 px-6 py-4 font-semibold text-accent-600">
            <Phone className="size-5" /> {ui.callNow[lang]}: +91 {hospital.emergencyPhone}
          </a>
        </div>
        <aside id="book" className="h-fit rounded-3xl bg-white p-7 shadow-[0_30px_60px_-30px_rgba(15,37,87,0.3)] ring-1 ring-ink/[0.07] lg:sticky lg:top-28">
          <h2 className="mb-6 font-display text-2xl text-brand-950">{ui.form.title[lang]}</h2>
          <AppointmentForm lang={lang} defaultService={s.slug} />
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <Eyebrow>{ui.pages.otherServices[lang]}</Eyebrow>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {others.map((o) => <ServiceCard key={o.slug} s={o} lang={lang} />)}
        </div>
      </section>
    </>
  );
}

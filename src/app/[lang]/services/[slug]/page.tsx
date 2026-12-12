import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Phone } from "lucide-react";
import { hospital, locales, telHref, visibleServices } from "@/content/site";
import { ui } from "@/content/ui";
import { ServiceIcon } from "@/components/icons";
import { AppointmentForm } from "@/components/appointment-form";
import { Eyebrow, ServiceCard } from "@/components/ui";
import { isLocale, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((lang) => visibleServices().map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  const s = visibleServices().find((x) => x.slug === slug);
  if (!isLocale(lang) || !s) return {};
  return pageMeta(lang, `/services/${slug}`, `${s.title[lang]} — ${lang === "hi" ? "सीतामढ़ी" : "Sitamarhi"}`, s.short[lang]);
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  const s = visibleServices().find((x) => x.slug === slug);
  if (!isLocale(lang) || !s) notFound();
  const others = visibleServices().filter((x) => x.slug !== slug && x.featured).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-teal-900 text-white">
        <div className="dots absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 py-20">
          <Link href={`/${lang}/services`} className="inline-flex items-center gap-2 text-sm text-teal-50/70 hover:text-white">
            <ArrowLeft className="size-4" /> {ui.pages.servicesTitle[lang]}
          </Link>
          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-center">
            <span className="flex size-20 shrink-0 items-center justify-center rounded-3xl bg-coral-500">
              <ServiceIcon name={s.icon} className="size-10" />
            </span>
            <div>
              <h1 className="animate-rise font-display text-5xl font-medium leading-tight sm:text-6xl">{s.title[lang]}</h1>
              <p className="mt-3 text-lg text-teal-50/80">{s.short[lang]}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-xl leading-relaxed text-ink">{s.body[lang]}</p>
          <h2 className="mt-12 font-display text-3xl text-teal-950">{ui.pages.whatWeOffer[lang]}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {s.points.map((p) => (
              <li key={p.en} className="flex items-start gap-3 rounded-2xl bg-white p-5 ring-1 ring-ink/[0.07]">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {p[lang]}
              </li>
            ))}
          </ul>
          <a href={telHref(hospital.emergencyPhone)} className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-coral-100 px-6 py-4 font-semibold text-coral-600">
            <Phone className="size-5" /> {ui.callNow[lang]}: +91 {hospital.emergencyPhone}
          </a>
        </div>
        <aside id="book" className="h-fit rounded-3xl bg-white p-7 shadow-[0_30px_60px_-30px_rgba(10,63,61,0.3)] ring-1 ring-ink/[0.07] lg:sticky lg:top-28">
          <h2 className="mb-6 font-display text-2xl text-teal-950">{ui.form.title[lang]}</h2>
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

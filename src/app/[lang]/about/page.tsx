import Image from "next/image";
import { Phone } from "lucide-react";
import { notFound } from "next/navigation";
import { hospital, whyUs, stats, telHref } from "@/content/site";
import { ui } from "@/content/ui";
import { PageHero, SectionHead } from "@/components/ui";
import { isLocale, pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/about", ui.pages.aboutTitle[lang], ui.pages.aboutLead[lang]);
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const p = ui.pages;

  return (
    <>
      <PageHero lang={lang} eyebrow={ui.nav.about[lang]} title={p.aboutTitle[lang]} lead={p.aboutLead[lang]} />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/5] overflow-hidden rounded-[2rem]">
            <Image src="/images/building-front.webp" alt={lang === "hi" ? "अस्पताल का मुख्य द्वार" : "Hospital main entrance"} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover" />
          </div>
          <div className="relative mt-16 aspect-[3/5] overflow-hidden rounded-[2rem]">
            <Image src="/images/reception.webp" alt={lang === "hi" ? "रिसेप्शन और रजिस्ट्रेशन डेस्क" : "Reception and registration desk"} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover" />
          </div>
        </div>
        <div>
          <SectionHead eyebrow={hospital.shortName[lang]} title={hospital.tagline[lang]} />
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{p.aboutBody[lang]}</p>
          <blockquote className="mt-10 border-l-4 border-accent-500 pl-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-600">{p.mission[lang]}</p>
            <p className="mt-2 font-display text-2xl text-brand-950">“{p.missionText[lang]}”</p>
          </blockquote>
          <div className="mt-10 flex flex-wrap items-center gap-5 rounded-3xl bg-white p-5 ring-1 ring-ink/[0.07]">
            <Image
              src={hospital.owner.photo}
              alt={hospital.owner.name[lang]}
              width={96}
              height={120}
              className="h-28 w-24 rounded-2xl object-cover object-top ring-4 ring-accent-100"
            />
            <div className="flex-1">
              <p className="text-lg font-semibold text-brand-950">{hospital.owner.name[lang]}</p>
              <p className="text-sm text-ink-soft">{hospital.owner.role[lang]}</p>
            </div>
            <a href={telHref(hospital.owner.phone)} className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-5 py-2.5 font-semibold text-brand-800 hover:bg-brand-100">
              <Phone className="size-4" /> {hospital.owner.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-brand-900 py-16 text-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.value}>
              <dt className="font-display text-5xl text-accent-500">{s.value}</dt>
              <dd className="mt-2 text-brand-50/75">{s.label[lang]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow={ui.sections.whyEyebrow[lang]} title={ui.sections.whyTitle[lang]} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {whyUs.map((w) => (
            <div key={w.title.en} className="rounded-3xl bg-white p-8 ring-1 ring-ink/[0.07]">
              <h3 className="text-xl font-semibold text-brand-950">{w.title[lang]}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{w.text[lang]}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

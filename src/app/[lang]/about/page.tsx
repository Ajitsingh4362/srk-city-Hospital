import Image from "next/image";
import { notFound } from "next/navigation";
import { hospital, whyUs, stats } from "@/content/site";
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
      <PageHero eyebrow={ui.nav.about[lang]} title={p.aboutTitle[lang]} lead={p.aboutLead[lang]} />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/5] overflow-hidden rounded-[2rem]">
            <Image src="/images/building-street.webp" alt={hospital.name[lang]} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover" />
          </div>
          <div className="relative mt-16 aspect-[3/5] overflow-hidden rounded-[2rem]">
            <Image src="/images/building-front.webp" alt={hospital.name[lang]} fill sizes="(min-width:1024px) 300px, 50vw" className="object-cover" />
          </div>
        </div>
        <div>
          <SectionHead eyebrow={hospital.shortName[lang]} title={hospital.tagline[lang]} />
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{p.aboutBody[lang]}</p>
          <blockquote className="mt-10 border-l-4 border-coral-500 pl-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral-600">{p.mission[lang]}</p>
            <p className="mt-2 font-display text-2xl text-teal-950">“{p.missionText[lang]}”</p>
          </blockquote>
        </div>
      </section>

      <section className="bg-teal-900 py-16 text-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.value}>
              <dt className="font-display text-5xl text-coral-500">{s.value}</dt>
              <dd className="mt-2 text-teal-50/75">{s.label[lang]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionHead eyebrow={ui.sections.whyEyebrow[lang]} title={ui.sections.whyTitle[lang]} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {whyUs.map((w) => (
            <div key={w.title.en} className="rounded-3xl bg-white p-8 ring-1 ring-ink/[0.07]">
              <h3 className="text-xl font-semibold text-teal-950">{w.title[lang]}</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">{w.text[lang]}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

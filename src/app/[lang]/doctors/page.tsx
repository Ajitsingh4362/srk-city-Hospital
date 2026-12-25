import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { visibleDoctors } from "@/content/site";
import { ui } from "@/content/ui";
import { DegreeBadges, DoctorAvatar, PageHero } from "@/components/ui";
import { breadcrumbSchema, doctorsSchema, JsonLd } from "@/lib/schema";
import { isLocale, pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/doctors">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/doctors");
}

export default async function Doctors({ params }: PageProps<"/[lang]/doctors">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [ui.nav.doctors[lang], "/doctors"])} />
      <JsonLd data={doctorsSchema(lang)} />
      <PageHero lang={lang} eyebrow={ui.sections.doctorsEyebrow[lang]} title={ui.pages.doctorsTitle[lang]} lead={ui.pages.doctorsLead[lang]} />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-20 lg:grid-cols-2">
        {visibleDoctors().map((d) => (
          <article key={d.slug} id={d.slug} className="reveal scroll-mt-28 overflow-hidden rounded-[2rem] bg-white p-3 ring-1 ring-ink/[0.07]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:aspect-[16/11]">
              {d.photo ? (
                <Image src={d.photo} alt={d.name[lang]} fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover object-[50%_25%]" />
              ) : (
                <DoctorAvatar d={d} size="lg" />
              )}
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-accent-600 shadow">{d.role[lang]}</span>
            </div>
            <div className="p-5 sm:p-7">
              <h2 className="font-display text-3xl font-semibold text-brand-950 sm:text-4xl">{d.name[lang]}</h2>
              <p className="mt-2 font-medium text-brand-700">{d.speciality[lang]}</p>
              <div className="mt-4"><DegreeBadges degrees={d.degrees} /></div>
              <p className="mt-5 leading-relaxed text-ink-soft">{d.bio[lang]}</p>
              <Link href={`/${lang}/contact#book`} className="mt-7 inline-flex w-fit rounded-full bg-brand-800 px-6 py-3 font-semibold text-white transition hover:bg-brand-900">
                {ui.book[lang]}
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

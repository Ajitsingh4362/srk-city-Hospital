import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { visibleDoctors } from "@/content/site";
import { ui } from "@/content/ui";
import { PageHero } from "@/components/ui";
import { isLocale, pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/doctors">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/doctors", ui.pages.doctorsTitle[lang], ui.pages.doctorsLead[lang]);
}

export default async function Doctors({ params }: PageProps<"/[lang]/doctors">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <PageHero eyebrow={ui.sections.doctorsEyebrow[lang]} title={ui.pages.doctorsTitle[lang]} lead={ui.pages.doctorsLead[lang]} />
      <section className="mx-auto max-w-7xl space-y-8 px-5 py-20">
        {visibleDoctors().map((d, i) => (
          <article
            key={d.slug}
            id={d.slug}
            className={`grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-ink/[0.07] ${i % 2 ? "md:grid-cols-[1fr_320px]" : "md:grid-cols-[320px_1fr]"}`}
          >
            <div className={`relative aspect-[4/5] bg-gradient-to-br from-teal-100 to-teal-50 md:aspect-auto md:min-h-96 ${i % 2 ? "md:order-2" : ""}`}>
              {d.photo ? (
                <Image src={d.photo} alt={d.name[lang]} fill sizes="(min-width:768px) 320px, 100vw" className="object-cover object-top" />
              ) : (
                <div className="flex size-full items-center justify-center">
                  <span className="flex size-36 items-center justify-center rounded-full bg-white font-display text-5xl text-teal-700">{d.initials}</span>
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="w-fit rounded-full bg-coral-100 px-3 py-1 text-xs font-semibold text-coral-600">{d.role[lang]}</span>
              <h2 className="mt-4 font-display text-4xl text-teal-950">{d.name[lang]}</h2>
              <p className="mt-2 font-medium text-teal-700">{d.speciality[lang]}</p>
              <p className="mt-2 text-sm text-ink-soft">{d.degrees}</p>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{d.bio[lang]}</p>
              <Link href={`/${lang}/contact#book`} className="mt-8 w-fit rounded-full bg-teal-800 px-6 py-3 font-semibold text-white transition hover:bg-teal-900">
                {ui.book[lang]}
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

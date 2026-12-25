import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, Phone, Siren } from "lucide-react";
import { hospital, mapEmbed, mapLink, telHref } from "@/content/site";
import { ui } from "@/content/ui";
import { AppointmentForm } from "@/components/appointment-form";
import { PageHero } from "@/components/ui";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { isLocale, pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/contact");
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const cards = [
    { icon: Siren, label: ui.emergency[lang], body: <a href={telHref(hospital.emergencyPhone)} className="text-xl font-semibold text-alert">+91 {hospital.emergencyPhone}</a> },
    {
      icon: Phone, label: ui.footer.reach[lang],
      body: hospital.phones.map((p) => <a key={p} href={telHref(p)} className="block font-semibold text-brand-950 hover:text-brand-700">+91 {p}</a>),
    },
    ...(hospital.email
      ? [{
          icon: Mail, label: lang === "hi" ? "ईमेल" : "Email",
          body: <a href={`mailto:${hospital.email}`} className="break-all text-[15px] font-semibold text-brand-950 hover:text-brand-700">{hospital.email}</a>,
        }]
      : []),
    { icon: Clock, label: ui.footer.timings[lang], body: <p className="text-ink-soft">{hospital.hours.emergency[lang]}<br />{hospital.hours.opd[lang]}</p> },
    {
      icon: MapPin, label: ui.sections.visitEyebrow[lang],
      body: <a href={mapLink} target="_blank" rel="noopener" className="text-ink-soft hover:text-brand-700">{hospital.address[lang]} →</a>,
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [ui.nav.contact[lang], "/contact"])} />
      <PageHero lang={lang} eyebrow={ui.nav.contact[lang]} title={ui.pages.contactTitle[lang]} lead={ui.pages.contactLead[lang]} />

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div className="grid h-fit gap-4">
          {cards.map(({ icon: Icon, label, body }) => (
            <div key={label} className="flex gap-5 rounded-3xl bg-white p-6 ring-1 ring-ink/[0.07]">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700"><Icon className="size-5" /></span>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">{label}</p>
                {body}
              </div>
            </div>
          ))}
        </div>

        <div id="book" className="scroll-mt-28 rounded-[2rem] bg-white p-8 shadow-[0_30px_60px_-30px_rgba(15,37,87,0.3)] ring-1 ring-ink/[0.07] sm:p-10">
          <h2 className="font-display text-3xl text-brand-950">{ui.form.title[lang]}</h2>
          <p className="mb-8 mt-2 text-ink-soft">{ui.sections.ctaText[lang]}</p>
          <AppointmentForm lang={lang} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <iframe
          title={ui.sections.visitTitle[lang]}
          src={mapEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[420px] w-full rounded-[2rem] border-0"
        />
      </section>
    </>
  );
}

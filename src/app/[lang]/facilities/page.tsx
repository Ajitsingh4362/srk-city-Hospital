import Link from "next/link";
import { notFound } from "next/navigation";
import { Ambulance, ArrowRight, Baby, BedDouble, FlaskConical, HeartPulse, ScanLine, Scissors, Siren, Stethoscope } from "lucide-react";
import Image from "next/image";
import { gallery, type L } from "@/content/site";
import { ui } from "@/content/ui";
import { PageHero, SectionHead } from "@/components/ui";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { isLocale, pageMeta } from "@/lib/seo";

const facilities: { icon: typeof Siren; title: L; text: L }[] = [
  { icon: Scissors, title: { en: "Operation Theatres", hi: "ऑपरेशन थिएटर" }, text: { en: "For planned and emergency surgery.", hi: "योजनाबद्ध और इमरजेंसी सर्जरी के लिए।" } },
  { icon: HeartPulse, title: { en: "ICU & Ventilator", hi: "आईसीयू एवं वेंटिलेटर" }, text: { en: "Monitoring and ventilator support, 24×7.", hi: "मॉनिटरिंग और वेंटिलेटर सुविधा, 24×7।" } },
  { icon: Baby, title: { en: "Labour Room", hi: "लेबर रूम" }, text: { en: "Normal and cesarean delivery, day and night.", hi: "नॉर्मल व सिजेरियन डिलीवरी, दिन-रात।" } },
  { icon: ScanLine, title: { en: "Laparoscopy", hi: "दूरबीन (लेप्रोस्कोपी)" }, text: { en: "Keyhole surgery through small cuts.", hi: "छोटे छेदों से ऑपरेशन।" } },
  { icon: FlaskConical, title: { en: "Pathology Lab", hi: "पैथोलॉजी लैब" }, text: { en: "Blood, urine and pre-operative tests in-house.", hi: "खून, पेशाब और ऑपरेशन से पहले की जाँच अस्पताल में ही।" } },
  { icon: Stethoscope, title: { en: "OPD", hi: "ओपीडी" }, text: { en: "Consultations, Monday to Saturday.", hi: "परामर्श, सोमवार से शनिवार।" } },
  { icon: BedDouble, title: { en: "Indoor Admission", hi: "भर्ती की सुविधा" }, text: { en: "Ward care and monitoring after surgery.", hi: "ऑपरेशन के बाद वार्ड में देखभाल और निगरानी।" } },
  { icon: Ambulance, title: { en: "Emergency & Ambulance", hi: "इमरजेंसी व एम्बुलेंस" }, text: { en: "Open 24 hours, every day.", hi: "हर दिन 24 घंटे खुला।" } },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/facilities">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/facilities");
}

export default async function Facilities({ params }: PageProps<"/[lang]/facilities">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [ui.nav.facilities[lang], "/facilities"])} />
      <PageHero lang={lang} eyebrow={ui.nav.facilities[lang]} title={ui.pages.facilitiesTitle[lang]} lead={ui.pages.facilitiesLead[lang]} />

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {facilities.map(({ icon: Icon, title, text }) => (
          <div key={title.en} className="rounded-3xl bg-white p-7 ring-1 ring-ink/[0.07]">
            <Icon className="size-8 text-accent-500" strokeWidth={1.6} />
            <h2 className="mt-5 text-lg font-semibold text-brand-950">{title[lang]}</h2>
            <p className="mt-1.5 text-ink-soft">{text[lang]}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-24 md:grid-cols-2">
        {[
          { src: "/images/building-street.webp", t: lang === "hi" ? "अस्पताल भवन, शंकर चौक" : "Hospital building, Shankar Chowk" },
          { src: "/images/reception.webp", t: lang === "hi" ? "रिसेप्शन और रजिस्ट्रेशन डेस्क" : "Reception and registration desk" },
        ].map((x) => (
          <figure key={x.src} className="reveal relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image src={x.src} alt={x.t} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/80 p-6 pt-16 font-medium text-white">{x.t}</figcaption>
          </figure>
        ))}
      </section>

      {/* A peek at the real photos, leading to the Gallery page */}
      {gallery.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 pb-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionHead eyebrow={ui.nav.gallery[lang]} title={lang === "hi" ? "अस्पताल की झलक" : "A look inside"} />
            <Link href={`/${lang}/gallery`} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-brand-800 ring-1 ring-ink/10 hover:ring-brand-700">
              {lang === "hi" ? "पूरी गैलरी देखें" : "See the full gallery"} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {gallery.slice(0, 3).map((g, k) => (
              <Link key={g.src} href={`/${lang}/gallery`} style={{ "--d": `${k * 90}ms` } as React.CSSProperties} className="reveal group relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
                <Image src={g.src} alt={g.alt[lang]} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/85 p-5 pt-14 text-sm font-semibold text-white">{g.alt[lang]}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

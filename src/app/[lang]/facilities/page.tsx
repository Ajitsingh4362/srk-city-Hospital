import Image from "next/image";
import { notFound } from "next/navigation";
import { Ambulance, BedDouble, Baby, FlaskConical, Scissors, Siren, Stethoscope, HeartPulse } from "lucide-react";
import { gallery, type L } from "@/content/site";
import { ui } from "@/content/ui";
import { PageHero, SectionHead } from "@/components/ui";
import { isLocale, pageMeta } from "@/lib/seo";

const facilities: { icon: typeof Siren; title: L; text: L }[] = [
  { icon: Siren, title: { en: "24×7 Emergency", hi: "24×7 इमरजेंसी" }, text: { en: "Always open, always staffed.", hi: "हमेशा खुला, हमेशा स्टाफ़ उपलब्ध।" } },
  { icon: BedDouble, title: { en: "ICU & Ventilator", hi: "आईसीयू व वेंटिलेटर" }, text: { en: "Monitored critical-care beds.", hi: "मॉनिटरिंग सहित क्रिटिकल केयर बेड।" } },
  { icon: Scissors, title: { en: "Operation Theatres", hi: "ऑपरेशन थिएटर" }, text: { en: "For all types of surgery.", hi: "सभी प्रकार की सर्जरी के लिए।" } },
  { icon: Baby, title: { en: "Labour Room", hi: "लेबर रूम" }, text: { en: "Normal & cesarean, day and night.", hi: "नॉर्मल व सिजेरियन, दिन-रात।" } },
  { icon: FlaskConical, title: { en: "Pathology Lab", hi: "पैथोलॉजी लैब" }, text: { en: "Tests and reports in-house.", hi: "जाँच और रिपोर्ट अस्पताल में ही।" } },
  { icon: Stethoscope, title: { en: "OPD", hi: "ओपीडी" }, text: { en: "Daily consultations.", hi: "रोज़ परामर्श।" } },
  { icon: HeartPulse, title: { en: "Indoor Wards", hi: "भर्ती वार्ड" }, text: { en: "Clean, nursed general wards.", hi: "साफ़-सुथरे वार्ड, नर्सिंग सहित।" } },
  { icon: Ambulance, title: { en: "Ambulance", hi: "एम्बुलेंस" }, text: { en: "One call away.", hi: "बस एक कॉल पर।" } },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/facilities">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/facilities", ui.pages.facilitiesTitle[lang], ui.pages.facilitiesLead[lang]);
}

export default async function Facilities({ params }: PageProps<"/[lang]/facilities">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <PageHero eyebrow={ui.nav.facilities[lang]} title={ui.pages.facilitiesTitle[lang]} lead={ui.pages.facilitiesLead[lang]} />

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {facilities.map(({ icon: Icon, title, text }) => (
          <div key={title.en} className="rounded-3xl bg-white p-7 ring-1 ring-ink/[0.07]">
            <Icon className="size-8 text-coral-500" strokeWidth={1.6} />
            <h2 className="mt-5 text-lg font-semibold text-teal-950">{title[lang]}</h2>
            <p className="mt-1.5 text-ink-soft">{text[lang]}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24">
        <SectionHead eyebrow={lang === "hi" ? "गैलरी" : "Gallery"} title={lang === "hi" ? "अस्पताल की झलक" : "A look inside"} />
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {gallery.map((g) => (
            <figure key={g.src} className="group relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={g.src} alt={g.alt[lang]} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-teal-950/80 p-5 pt-16 text-sm font-medium text-white">
                {g.alt[lang]}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}

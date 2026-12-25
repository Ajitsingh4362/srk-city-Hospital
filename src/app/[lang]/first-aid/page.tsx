import { notFound } from "next/navigation";
import { Check, Phone, X } from "lucide-react";
import { hospital, telHref } from "@/content/site";
import { firstAid } from "@/content/first-aid";
import { ui } from "@/content/ui";
import { PageHero } from "@/components/ui";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { isLocale, pageMeta } from "@/lib/seo";

const title = { en: "First aid: what to do until you reach us", hi: "प्राथमिक उपचार: अस्पताल पहुँचने तक क्या करें" };
const lead = {
  en: "Simple steps for common emergencies in Sitamarhi — snake bite, burns, accidents, heat stroke and chest pain. Then call us and come in.",
  hi: "आम इमरजेंसी के आसान कदम — साँप काटना, जलना, दुर्घटना, लू और सीने में दर्द। फिर हमें कॉल करें और अस्पताल आएँ।",
};

export async function generateMetadata({ params }: PageProps<"/[lang]/first-aid">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/first-aid");
}

export default async function FirstAidPage({ params }: PageProps<"/[lang]/first-aid">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const hi = lang === "hi";

  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [hi ? "प्राथमिक उपचार" : "First aid", "/first-aid"])} />
      <PageHero lang={lang} eyebrow={hi ? "प्राथमिक उपचार" : "First aid"} title={title[lang]} lead={lead[lang]} />

      {/* Jump links */}
      <nav className="sticky top-[76px] z-30 border-b border-ink/5 bg-sand/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3">
          {firstAid.map((f) => (
            <a key={f.slug} href={`#${f.slug}`} className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-medium text-brand-900 ring-1 ring-ink/10 hover:ring-brand-700">
              {f.title[lang]}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-5xl space-y-8 px-5 py-16">
        {firstAid.map((f, i) => (
          <article key={f.slug} id={f.slug} className="reveal scroll-mt-40 overflow-hidden rounded-[2rem] bg-white ring-1 ring-ink/[0.07]">
            <header className="flex items-start gap-5 border-b border-ink/5 p-7 sm:p-9">
              <span className="font-display text-5xl font-light text-accent-500/80">0{i + 1}</span>
              <div>
                <h2 className="font-display text-3xl text-brand-950">{f.title[lang]}</h2>
                <p className="mt-2 text-ink-soft">{f.signs[lang]}</p>
              </div>
            </header>
            <div className="grid gap-px bg-ink/5 md:grid-cols-[1.4fr_1fr]">
              <div className="bg-white p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-700">{hi ? "क्या करें" : "Do"}</p>
                <ol className="mt-4 space-y-3">
                  {f.do.map((d) => (
                    <li key={d.en} className="flex gap-3">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700"><Check className="size-3.5" strokeWidth={3} /></span>
                      {d[lang]}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-accent-100/40 p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-600">{hi ? "क्या न करें" : "Don't"}</p>
                <ul className="mt-4 space-y-3">
                  {f.dont.map((d) => (
                    <li key={d.en} className="flex gap-3">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-600"><X className="size-3.5" strokeWidth={3} /></span>
                      {d[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}

        <div className="reveal flex flex-col items-center gap-5 rounded-[2rem] bg-alert p-10 text-center text-white">
          <p className="font-display text-3xl">{hi ? "इमरजेंसी में देर न करें" : "In an emergency, don't wait"}</p>
          <a href={telHref(hospital.emergencyPhone)} className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-xl font-semibold text-alert">
            <Phone className="size-5" /> {ui.callNow[lang]}: {hospital.emergencyPhone}
          </a>
          <p className="max-w-xl text-sm text-white/80">
            {hi ? "यह जानकारी केवल प्राथमिक मदद के लिए है, डॉक्टर के इलाज का विकल्प नहीं।" : "This information is for first help only and does not replace treatment by a doctor."}
          </p>
        </div>
      </div>
    </>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CloudRain, Snowflake, Sun, ArrowRight } from "lucide-react";
import type { Locale, L } from "@/content/site";

type Season = { key: string; icon: typeof Sun; tone: string; title: L; tips: L[]; link: { href: string; label: L } };

/** Seasonal health advice for Sitamarhi. Months: winter Nov–Feb, summer Mar–Jun, monsoon Jul–Oct. */
const seasons: Season[] = [
  {
    key: "winter",
    icon: Snowflake,
    tone: "from-[#e3eefc] to-[#f3f7fd] text-[#25507a]",
    title: { en: "Winter care", hi: "सर्दी में सावधानी" },
    tips: [
      { en: "Keep elderly people and small children warm, especially at night.", hi: "बुज़ुर्गों और छोटे बच्चों को, ख़ासकर रात में, गर्म रखें।" },
      { en: "Never sleep in a closed room with a burning angithi or heater — smoke can suffocate.", hi: "बंद कमरे में अंगीठी जलाकर कभी न सोएँ — धुएँ से दम घुट सकता है।" },
      { en: "BP and heart patients: don't skip medicines; avoid very early cold walks.", hi: "बीपी व दिल के मरीज़: दवा न छोड़ें; सुबह की तेज़ ठंड में बाहर जाने से बचें।" },
    ],
    link: { href: "/services/general-medicine", label: { en: "See a physician", hi: "डॉक्टर से मिलें" } },
  },
  {
    key: "summer",
    icon: Sun,
    tone: "from-[#fff1dc] to-[#fff8ee] text-[#8a4b0f]",
    title: { en: "Summer & heat-wave care", hi: "गर्मी और लू से बचाव" },
    tips: [
      { en: "Drink water often; carry ORS when going out.", hi: "बार-बार पानी पिएँ; बाहर जाते समय ओआरएस साथ रखें।" },
      { en: "Avoid direct sun from 12 to 4 pm; cover your head.", hi: "दोपहर 12 से 4 बजे तक सीधी धूप से बचें; सिर ढककर रखें।" },
      { en: "Dizziness, very hot skin or confusion? Treat as heat stroke.", hi: "चक्कर, शरीर बहुत गर्म या उलझन? इसे लू मानकर तुरंत उपचार करें।" },
    ],
    link: { href: "/first-aid#heatstroke", label: { en: "Heat-stroke first aid", hi: "लू का प्राथमिक उपचार" } },
  },
  {
    key: "monsoon",
    icon: CloudRain,
    tone: "from-[#dff1ec] to-[#f0f8f5] text-[#0b5552]",
    title: { en: "Monsoon care", hi: "बरसात में सावधानी" },
    tips: [
      { en: "Use mosquito nets and repellent — dengue and malaria rise now.", hi: "मच्छरदानी व रिपेलेंट का प्रयोग करें — इस मौसम में डेंगू और मलेरिया बढ़ते हैं।" },
      { en: "Drink boiled or filtered water to avoid diarrhoea and typhoid.", hi: "दस्त और टाइफ़ाइड से बचने के लिए उबला या फ़िल्टर पानी पिएँ।" },
      { en: "Snake bites increase — use a torch at night and wear footwear.", hi: "साँप काटने की घटनाएँ बढ़ती हैं — रात में टॉर्च और जूते-चप्पल का प्रयोग करें।" },
    ],
    link: { href: "/first-aid#snake-bite", label: { en: "Snake-bite first aid", hi: "साँप काटने पर क्या करें" } },
  },
];

const seasonFor = (month: number) => (month >= 10 || month <= 1 ? seasons[0] : month <= 5 ? seasons[1] : seasons[2]);

export function SeasonalCare({ lang }: { lang: Locale }) {
  // The month is read in the browser so the advice stays current without a rebuild.
  const [season, setSeason] = useState<Season | null>(null);
  useEffect(() => {
    const id = requestAnimationFrame(() => setSeason(seasonFor(new Date().getMonth())));
    return () => cancelAnimationFrame(id);
  }, []);
  if (!season) return <div className="min-h-64" aria-hidden />;
  const Icon = season.icon;

  return (
    <div className={`reveal in grid gap-8 rounded-[2rem] bg-gradient-to-br p-8 sm:p-12 lg:grid-cols-[auto_1fr_auto] lg:items-center ${season.tone}`}>
      <span className="flex size-20 items-center justify-center rounded-3xl bg-white/80 shadow-sm">
        <Icon className="size-10" strokeWidth={1.5} />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] opacity-70">
          {lang === "hi" ? "इस मौसम की सलाह" : "This season's advice"}
        </p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl">{season.title[lang]}</h2>
        <ul className="mt-5 grid gap-3 text-[15px] text-ink md:grid-cols-3">
          {season.tips.map((t) => (
            <li key={t.en} className="rounded-2xl bg-white/70 p-4 leading-relaxed">{t[lang]}</li>
          ))}
        </ul>
      </div>
      <Link href={`/${lang}${season.link.href}`} className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold shadow-sm transition hover:shadow-md">
        {season.link.label[lang]} <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}

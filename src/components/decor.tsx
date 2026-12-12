import Link from "next/link";
import type { Locale } from "@/content/site";
import { visibleServices } from "@/content/site";
import { ServiceIcon } from "./icons";

/** Animated heartbeat line. */
export function EcgLine({ className = "" }: { className?: string }) {
  const d =
    "M0 40 H120 L135 40 L145 18 L158 62 L170 8 L184 70 L196 40 H330 L345 40 L355 26 L366 54 L378 40 H520 L535 40 L545 18 L558 62 L570 8 L584 70 L596 40 H800";
  return (
    <svg viewBox="0 0 800 80" preserveAspectRatio="none" className={className} aria-hidden>
      <path d={d} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2" />
      <path d={d} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ecg-trace" pathLength={1} />
    </svg>
  );
}

/** Endless scrolling strip of services. */
export function ServiceMarquee({ lang }: { lang: Locale }) {
  const items = visibleServices();
  const row = (hidden?: boolean) => (
    <ul className="marquee-track flex shrink-0 items-center gap-12 pr-12" aria-hidden={hidden}>
      {items.map((s) => (
        <li key={s.slug} className="flex items-center gap-3 whitespace-nowrap">
          <ServiceIcon name={s.icon} className="size-6 text-coral-500" />
          <Link href={`/${lang}/services/${s.slug}`} tabIndex={hidden ? -1 : undefined} className="font-display text-2xl text-white/90 hover:text-white sm:text-3xl">
            {s.title[lang]}
          </Link>
          <span className="ml-9 text-coral-500">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee relative flex overflow-hidden border-y border-white/10 bg-teal-900 py-6">
      {row()}
      {row(true)}
    </div>
  );
}

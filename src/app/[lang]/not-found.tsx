import Link from "next/link";
import { hospital, telHref } from "@/content/site";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-28 text-center">
      <svg viewBox="0 0 400 80" className="mx-auto h-20 w-full max-w-md text-accent-500" aria-hidden>
        <path
          d="M0 40 H80 L92 40 L100 16 L110 64 L120 8 L130 70 L140 40 H400"
          fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
          pathLength={1} className="flatline"
        />
      </svg>
      <p className="mt-6 font-display text-8xl text-brand-950">404</p>
      <h1 className="mt-4 font-display text-3xl text-brand-950">इस पेज की धड़कन नहीं मिली</h1>
      <p className="mt-2 text-ink-soft">This page has no pulse — but our emergency team always does.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-brand-800 px-6 py-3 font-semibold text-white">होम · Home</Link>
        <a href={telHref(hospital.emergencyPhone)} className="rounded-full bg-alert px-6 py-3 font-semibold text-white">इमरजेंसी · {hospital.emergencyPhone}</a>
      </div>
    </section>
  );
}

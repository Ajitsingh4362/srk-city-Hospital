import { Phone } from "lucide-react";
import { hospital, telHref, waHref, type Locale } from "@/content/site";
import { ui } from "@/content/ui";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.24-9.43 9.44-9.43a9.4 9.4 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43zm8.03-17.46A11.3 11.3 0 0 0 12.05.7C5.8.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.3 11.3 0 0 0 5.43 1.38h.01c6.25 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.33-8.02z" />
    </svg>
  );
}

export function FloatingActions({ lang }: { lang: Locale }) {
  return (
    <>
      {/* Desktop: floating WhatsApp */}
      <a
        href={waHref(lang === "hi" ? "नमस्ते, मुझे अपॉइंटमेंट चाहिए।" : "Hello, I would like an appointment.")}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 transition hover:scale-105 md:flex"
      >
        <WhatsAppGlyph className="size-7" />
      </a>

      {/* Mobile: sticky action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-ink/10 bg-white/95 p-2.5 backdrop-blur md:hidden">
        <a href={telHref(hospital.emergencyPhone)} className="flex items-center justify-center gap-2 rounded-xl bg-alert py-3 text-[15px] font-semibold text-white">
          <Phone className="size-4" /> {ui.callNow[lang]}
        </a>
        <a
          href={waHref(lang === "hi" ? "नमस्ते, मुझे अपॉइंटमेंट चाहिए।" : "Hello, I would like an appointment.")}
          target="_blank"
          rel="noopener"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 text-[15px] font-semibold text-white"
        >
          <WhatsAppGlyph className="size-5" /> {ui.whatsapp[lang]}
        </a>
      </div>
    </>
  );
}

import Link from "next/link";
import { CalendarCheck, Phone } from "lucide-react";
import { hospital, telHref, waHref, type Locale } from "@/content/site";
import { ui } from "@/content/ui";
import { HelpChat } from "./help-chat";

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
      <HelpChat lang={lang} />

      {/* Mobile: sticky action bar — Call, WhatsApp, Book */}
      <nav
        aria-label={lang === "hi" ? "अस्पताल से संपर्क करें" : "Contact the hospital"}
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-ink/10 bg-white p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <a href={telHref(hospital.phones[0])} className="flex flex-col items-center justify-center gap-1 rounded-xl bg-alert py-2 text-[13px] font-semibold text-white">
          <Phone className="ring-shake size-5" /> {lang === "hi" ? "कॉल" : "Call"}
        </a>
        <a
          href={waHref(lang === "hi" ? "नमस्ते, मुझे अपॉइंटमेंट चाहिए।" : "Hello, I would like an appointment.")}
          target="_blank"
          rel="noopener"
          className="flex flex-col items-center justify-center gap-1 rounded-xl bg-[#25D366] py-2 text-[13px] font-semibold text-white"
        >
          <WhatsAppGlyph className="size-5" /> {ui.whatsapp[lang]}
        </a>
        <Link href={`/${lang}#book`} className="flex flex-col items-center justify-center gap-1 rounded-xl bg-brand-800 py-2 text-[13px] font-semibold text-white">
          <CalendarCheck className="size-5" /> {lang === "hi" ? "बुक करें" : "Book"}
        </Link>
      </nav>
    </>
  );
}

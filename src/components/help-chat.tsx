"use client";

import { useState } from "react";
import { MessageCircleHeart, X, Send } from "lucide-react";
import { hospital, telHref, waHref, type Locale } from "@/content/site";

/** Floating "how can we help?" panel with ready-made questions that open in WhatsApp. */
export function HelpChat({ lang }: { lang: Locale }) {
  const hi = lang === "hi";
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  const quick = hi
    ? ["मुझे अपॉइंटमेंट चाहिए", "डॉक्टर कब उपलब्ध हैं?", "ऑपरेशन का खर्च जानना है", "डिलीवरी के बारे में पूछना है", "रिपोर्ट के बारे में पूछना है"]
    : ["I need an appointment", "When are the doctors available?", "I want to know surgery costs", "I have a question about delivery", "I have a question about my report"];

  const send = (msg: string) => window.open(waHref(msg), "_blank", "noopener");

  return (
    <div className="fixed bottom-6 right-6 z-40 hidden md:block">
      {open && (
        <div className="chat-pop mb-4 w-[22rem] overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-20px_rgba(6,42,41,0.45)] ring-1 ring-ink/10">
          <div className="relative overflow-hidden bg-teal-800 p-5 text-white">
            <div className="dots absolute inset-0" aria-hidden />
            <p className="relative font-display text-xl">{hi ? "नमस्ते!" : "Hello!"}</p>
            <p className="relative mt-1 text-sm text-teal-50/80">
              {hi ? "हम कैसे मदद कर सकते हैं? सवाल चुनें, जवाब व्हाट्सऐप पर मिलेगा।" : "How can we help? Pick a question — we reply on WhatsApp."}
            </p>
          </div>
          <div className="space-y-2 bg-sand/60 p-4">
            <div className="chat-bubble w-fit max-w-[85%] rounded-2xl rounded-tl-md bg-white px-4 py-2.5 text-sm text-ink shadow-sm">
              {hi ? "आमतौर पर हम कुछ ही मिनटों में जवाब देते हैं।" : "We usually reply within a few minutes."}
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {quick.map((q) => (
                <button key={q} onClick={() => send(q)} className="rounded-full border border-teal-700/30 bg-white px-3.5 py-2 text-left text-sm text-teal-900 transition hover:bg-teal-800 hover:text-white">
                  {q}
                </button>
              ))}
              <a href={telHref(hospital.emergencyPhone)} className="rounded-full bg-alert px-3.5 py-2 text-sm font-semibold text-white">
                {hi ? "एम्बुलेंस / इमरजेंसी" : "Ambulance / emergency"}
              </a>
            </div>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (text.trim()) send(text.trim());
            }}
            className="flex items-center gap-2 border-t border-ink/5 p-3"
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={hi ? "अपना सवाल लिखें…" : "Type your question…"}
              className="flex-1 rounded-full bg-sand px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-600/30"
            />
            <button aria-label={hi ? "भेजें" : "Send"} className="flex size-10 items-center justify-center rounded-full bg-[#25D366] text-white">
              <Send className="size-4" />
            </button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={hi ? "मदद" : "Help"}
        className="group relative ml-auto flex h-14 items-center gap-2 rounded-full bg-teal-800 pl-4 pr-5 text-white shadow-xl shadow-teal-900/30 transition hover:bg-teal-900"
      >
        {!open && <span className="absolute inset-0 rounded-full bg-teal-600/40 animate-pulse-ring" aria-hidden />}
        {open ? <X className="relative size-6" /> : <MessageCircleHeart className="relative size-6" />}
        <span className="relative text-sm font-semibold">{open ? (hi ? "बंद करें" : "Close") : hi ? "पूछिए" : "Ask us"}</span>
      </button>
    </div>
  );
}

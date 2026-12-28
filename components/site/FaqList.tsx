"use client";

import type { Faq } from "@/lib/seo";

// Native <details>: the answers are in the server-rendered HTML and work without JavaScript.
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <details
          key={f.question}
          className="group"
          onToggle={(e) => {
            if ((e.currentTarget as HTMLDetailsElement).open)
              (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("trackCustom", "FAQClick", { question: f.question });
          }}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-[18px] font-medium tracking-[-0.015em] text-ink [&::-webkit-details-marker]:hidden">
            <h3>{f.question}</h3>
            <svg viewBox="0 0 20 20" className="h-4 w-4 flex-none text-mute transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M10 3v14M3 10h14" strokeLinecap="round" />
            </svg>
          </summary>
          <p className="pb-6 pr-10 text-[17px] leading-[1.6] text-mute">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

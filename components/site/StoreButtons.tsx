"use client";

import { APP } from "@/lib/seo";
import { cn } from "@/lib/utils";

function trackLead(store: "App Store" | "Google Play", where: string) {
  const w = window as unknown as { fbq?: (...a: unknown[]) => void };
  w.fbq?.("track", "Lead", { content_name: store, content_category: store === "App Store" ? "iOS" : "Android", placement: where });
}

const Apple = () => (
  <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="currentColor" aria-hidden>
    <path d="M16.37 12.9c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.27-1.6 2.78-.41 6.9 1.15 9.15.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.23-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.66ZM14.1 6.1c.63-.77 1.06-1.83.94-2.9-.91.04-2.02.61-2.67 1.37-.58.67-1.1 1.76-.96 2.8 1.02.08 2.06-.52 2.69-1.27Z" />
  </svg>
);

const Play = () => (
  <svg viewBox="0 0 24 24" className="h-[16px] w-[16px]" fill="currentColor" aria-hidden>
    <path d="M5 3.4c0-.8.9-1.3 1.6-.9l14 8.6c.7.4.7 1.4 0 1.8l-14 8.6c-.7.4-1.6-.1-1.6-.9V3.4Z" />
  </svg>
);

export function StoreButtons({ where, className, invert = false }: { where: string; className?: string; invert?: boolean }) {
  const base = cn(
    "inline-flex h-12 items-center gap-2 rounded-full px-6 text-[16px] font-medium transition-colors",
    invert ? "bg-white text-ink hover:bg-mist" : "bg-ink text-white hover:bg-black",
  );
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <a href={APP.iosUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackLead("App Store", where)} className={base} aria-label="Download on the App Store">
        <Apple />
        App Store
      </a>
      <a href={APP.androidUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackLead("Google Play", where)} className={base} aria-label="Get it on Google Play">
        <Play />
        Google Play
      </a>
    </div>
  );
}

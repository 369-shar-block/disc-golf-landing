"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { APP, NAV } from "@/lib/seo";
import { Brand } from "./Brand";

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl">
      <nav className="wrap flex h-14 items-center justify-between" aria-label="Main">
        <Brand />
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => {
            const active = path === n.href || path.startsWith(n.href + "/");
            return (
              <li key={n.href}>
                <Link href={n.href} aria-current={active ? "page" : undefined} className={`text-[14px] transition-colors hover:text-ink ${active ? "text-ink" : "text-mute"}`}>
                  {n.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={APP.iosUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.("track", "Lead", { content_name: "App Store", content_category: "iOS", placement: "nav" })}
            className="rounded-full bg-ink px-4 py-1.5 text-[14px] font-medium text-white transition-colors hover:bg-black"
          >
            Try it free
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-ink lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 9h16M4 15h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <ul className="wrap h-[calc(100dvh-3.5rem)] bg-white pt-4 lg:hidden">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="block py-3 text-[28px] font-semibold tracking-[-0.03em] text-ink">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

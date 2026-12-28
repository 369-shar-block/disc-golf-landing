import Link from "next/link";
import { APP } from "@/lib/seo";
import { REVIEWS } from "@/lib/reviews";
import { StoreButtons } from "./StoreButtons";

export function SectionHead({
  label,
  title,
  intro,
  align = "left",
  as: H = "h2",
}: {
  label?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      {label && <p className="label mb-3">{label}</p>}
      <H className={`display ${H === "h1" ? "text-[44px] sm:text-[64px] lg:text-[76px]" : "text-[34px] sm:text-[48px]"}`}>{title}</H>
      {intro && <p className={`lede mt-5 ${align === "center" ? "mx-auto max-w-2xl" : ""}`}>{intro}</p>}
    </div>
  );
}

export function TrustRow({ className = "" }: { className?: string }) {
  return (
    <p className={`text-[14px] text-mute ${className}`}>
      Free for {APP.trialDays} days, then ${APP.priceYearly} a year. Rated {APP.ratingValue} on the App Store.
    </p>
  );
}

export function Reviews({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-10 md:grid-cols-3 md:gap-12">
      {REVIEWS.slice(1, 1 + count).map((r) => (
        <figure key={r.name}>
          <blockquote className="text-pretty text-[19px] leading-[1.5] tracking-[-0.018em] text-ink">&ldquo;{r.text}&rdquo;</blockquote>
          <figcaption className="mt-5 text-[14px] text-mute">{r.name}, App Store review</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Pricing() {
  const items = [
    "Pose Estimation for backhand and forehand",
    "Form Analysis with the fix and a drill",
    "3D Throw and side-by-side compare",
    "DGFA Caddie, the drill library and chat",
  ];
  return (
    <div>
      <p className="display text-[56px] sm:text-[72px]">${APP.priceYearly}</p>
      <p className="lede mt-2">A year, for everything. The first {APP.trialDays} days are free.</p>
      <ul className="mt-8 divide-y divide-line border-y border-line text-[16px] text-ink">
        {items.map((it) => (
          <li key={it} className="py-3.5">
            {it}
          </li>
        ))}
      </ul>
      <StoreButtons where="pricing" className="mt-8" />
      <p className="mt-5 text-[14px] text-mute">Cancel anytime in your App Store or Google Play settings.</p>
    </div>
  );
}

export function FinalCta({ title = "See what you felt.", where = "final-cta" }: { title?: string; where?: string }) {
  return (
    <section className="bg-mist">
      <div className="wrap py-28 text-center sm:py-40">
        <h2 className="display mx-auto max-w-3xl text-[44px] sm:text-[64px]">{title}</h2>
        <StoreButtons where={where} className="mt-9 justify-center" />
        <TrustRow className="mt-6" />
      </div>
    </section>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 20 20" className="h-[0.8em] w-[0.8em] transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M7 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MoreLink({ href, children, className = "text-ink" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group mt-7 inline-flex items-center gap-1.5 text-[17px] font-medium ${className}`}>
      <span className="underline decoration-current/30 underline-offset-4 group-hover:decoration-current">{children}</span>
      <Arrow />
    </Link>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[14px] text-mute">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {i < items.length - 1 ? (
              <Link href={it.path} className="hover:text-ink">
                {it.name}
              </Link>
            ) : (
              <span className="text-ink">{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

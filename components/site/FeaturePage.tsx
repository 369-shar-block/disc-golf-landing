import { JsonLd, breadcrumbSchema, faqSchema, type Faq } from "@/lib/seo";
import { FaqList } from "./FaqList";
import { StoreButtons } from "./StoreButtons";
import { FinalCta, SectionHead } from "./blocks";

// Shared layout for /features/* and /technology: centered opening, one visual, page sections
// (children), a page FAQ (also emitted as FAQPage JSON-LD) and the closing call to action.
export function FeaturePage({
  path,
  label,
  title,
  intro,
  visual,
  faqs,
  ctaTitle,
  children,
}: {
  path: string;
  label: string;
  title: React.ReactNode;
  intro: string;
  visual?: React.ReactNode;
  faqs: Faq[];
  ctaTitle?: string;
  children: React.ReactNode;
}) {
  const id = path.split("/").pop();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: label, path },
  ];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <section data-section={`${id}-hero`} className="wrap pb-20 pt-16 sm:pb-28 sm:pt-24">
        <SectionHead as="h1" align="center" label={label} title={title} intro={intro} />
        <StoreButtons where={`feature-${id}`} className="mt-9 justify-center" />
        {visual && <div className="mt-16 sm:mt-20">{visual}</div>}
      </section>
      {children}
      <section data-section={`${id}-faq`} className="wrap grid gap-10 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHead title="Questions" />
        <FaqList faqs={faqs} />
      </section>
      <FinalCta title={ctaTitle} where={`feature-${id}-final`} />
    </>
  );
}

// A titled band of explanatory content used inside feature pages.
export function Band({ title, children, id }: { title: React.ReactNode; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="wrap">
      <div className="grid gap-8 border-t border-line py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHead title={title} />
        <div className="space-y-6 text-[18px] leading-[1.6] text-mute">{children}</div>
      </div>
    </section>
  );
}

export function Points({ items }: { items: { t: string; d: string }[] }) {
  return (
    <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
      {items.map((p) => (
        <div key={p.t}>
          <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">{p.t}</h3>
          <p className="mt-2 text-[17px] leading-[1.55] text-mute">{p.d}</p>
        </div>
      ))}
    </div>
  );
}

import type { Metadata } from "next";
import { APP, FAQS, JsonLd, faqSchema } from "@/lib/seo";
import { NextUpdate } from "@/components/site/NextUpdate";
import { ThrowVideo } from "@/components/site/ThrowVideo";
import { Views } from "@/components/site/Views";
import { StoreButtons } from "@/components/site/StoreButtons";
import { FaqList } from "@/components/site/FaqList";
import { FinalCta, MoreLink, Pricing, Reviews, SectionHead, TrustRow } from "@/components/site/blocks";
import { LatestGuides } from "@/components/site/LatestGuides";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: "Disc Golf Form Analyzer: see what you felt",
    description: "The most accurate disc golf form analysis, and the simplest to use. Film one throw on your phone and see what your body did, what to fix first, and the drill that fixes it.",
    url: "/",
  },
};

const NUMBERS = [
  { k: APP.throwsAnalyzed, v: "throws analyzed" },
  { k: APP.downloads, v: "disc golfers downloaded the app" },
  { k: `${APP.ratingValue}`, v: `on the App Store, ${APP.ratingCount} ratings` },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />

      <section data-section="hero" className="wrap grid items-center gap-14 pb-20 pt-14 sm:pb-28 sm:pt-20 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
        <div className="text-center lg:text-left">
          <p className="text-[17px] font-medium text-ink">Disc Golf Form Analyzer</p>
          <h1 className="display mt-3 text-[56px] sm:text-[84px] lg:text-[100px]">See what you felt.</h1>
          <p className="lede mx-auto mt-6 max-w-[34rem] lg:mx-0">
            The most accurate disc golf form analysis, and the simplest to use. Film one throw on your phone. See what your body did, what to fix first, and the drill that fixes it.
          </p>
          <StoreButtons where="hero" className="mt-9 justify-center lg:justify-start" />
          <TrustRow className="mt-5" />
        </div>
        <ThrowVideo priority className="mx-auto max-w-[300px] rounded-[32px] sm:max-w-[360px]" />
      </section>

      <NextUpdate />

      <section data-section="pose-estimation" className="wrap pt-28 text-center sm:pt-40">
        <SectionHead
          align="center"
          title={<><span className="block">The most accurate.</span> And the simplest.</>}
          intro="You film. It does the rest. No sensors to buy. No frames to mark. No numbers to decode. Computer vision follows every joint through every frame, and if your camera angle can't show something, it tells you instead of guessing."
        />
        <MoreLink href="/features/pose-estimation">Pose Estimation</MoreLink>
      </section>

      <section data-section="form-analysis" className="wrap grid gap-14 py-28 sm:py-40 lg:grid-cols-2 lg:gap-24">
        <div>
          <SectionHead
            title="One thing to fix first."
            intro="Ask ten players about your form and you get ten answers. Form Analysis gives you the one issue that matters most, why it happens, and a drill to take to the field."
          />
          <MoreLink href="/features/form-analysis">Form Analysis</MoreLink>
        </div>
        <dl className="divide-y divide-line border-y border-line">
          {[
            ["What's working", "The parts of your throw to leave alone."],
            ["The main issue", "One priority, not a list of twenty."],
            ["Why it happens", "The cause in your sequence, so it doesn't come back."],
            ["The drill", "Something you can practice today."],
          ].map(([t, d]) => (
            <div key={t} className="py-6">
              <dt className="text-[22px] font-semibold tracking-[-0.025em] text-ink">{t}</dt>
              <dd className="mt-1 text-[17px] text-mute">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section data-section="3d-throw" className="bg-night text-white">
        <div className="wrap py-24 text-center sm:py-36">
          <h2 className="display mx-auto max-w-3xl !text-white text-[40px] sm:text-[64px]">
            <span className="block">Film it once.</span> See it from anywhere.
          </h2>
          <p className="lede mx-auto mt-5 max-w-2xl !text-white/70">
            3D Throw turns one ordinary phone video into a body you can turn, slow down and compare. The view from above shows the pull your camera
            never could.
          </p>
          <div className="mx-auto mt-14 max-w-[56rem]">
            <Views />
          </div>
          <MoreLink href="/features/3d-throw" className="text-white">
            3D Throw
          </MoreLink>
        </div>
      </section>

      <section data-section="technology" className="bg-mist">
        <div className="wrap py-28 sm:py-40">
          <SectionHead
            align="center"
            title={<><span className="block">Built on machine learning.</span> Built for disc golf.</>}
            intro="Computer vision, 3D body reconstruction and motion analysis, working together on one second of your throw."
          />
          <dl className="mt-16 grid gap-10 text-center sm:grid-cols-3">
            {NUMBERS.map((s) => (
              <div key={s.v} className="flex flex-col-reverse">
                <dt className="mt-1 text-[16px] text-mute">{s.v}</dt>
                <dd className="display text-[52px] sm:text-[60px]">{s.k}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 text-center">
            <MoreLink href="/technology">How the technology works</MoreLink>
          </div>
        </div>
      </section>

      <section data-section="reviews" className="wrap py-28 sm:py-40">
        <Reviews />
      </section>

      <section data-section="pricing" className="wrap">
        <div className="grid gap-16 border-t border-line py-24 sm:py-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Pricing />
          <div id="faq">
            <FaqList faqs={FAQS} />
            <MoreLink href="/compare">Compare your options</MoreLink>
          </div>
        </div>
      </section>

      <LatestGuides />
      <FinalCta title="Your next throw is one video away." />
    </>
  );
}

export const dynamic = "force-static";

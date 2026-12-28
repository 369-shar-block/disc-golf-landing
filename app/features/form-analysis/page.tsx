import type { Metadata } from "next";
import Link from "next/link";
import { FeaturePage, Band, Points } from "@/components/site/FeaturePage";

export const metadata: Metadata = {
  title: "Disc Golf Form Analysis: The Main Fault, the Fix and the Drill",
  description:
    "Disc golf form analysis from one phone video: what's working, the main issue, why it happens, the fix and a drill. Backhand, forehand and putting from one phone video, with answers to your follow-up questions.",
  alternates: { canonical: "/features/form-analysis" },
  openGraph: { title: "Disc golf form analysis: the fix and the drill", url: "/features/form-analysis" },
};

const FAQS = [
  {
    question: "What does a form analysis tell me?",
    answer:
      "What is working in your throw, the one main issue holding you back, why it happens (the root cause, not just the symptom), how to fix it, and a drill to practice the fix.",
  },
  {
    question: "Which throws does it cover?",
    answer: "Backhand, forehand and putting. For body tracking on the video itself, use Pose Estimation (backhand and forehand).",
  },
  {
    question: "Do I have to mark positions or draw lines on my video?",
    answer: "No. You upload the clip and the software finds your body in every frame on its own. There is nothing to mark, trim to the frame or measure by hand.",
  },
  {
    question: "Can I ask questions about my analysis?",
    answer: "Yes. You can ask follow-up questions about your throw in plain language, for example how to practice the drill or what to film next.",
  },
  {
    question: "How long does an analysis take?",
    answer: "Usually a minute or two after the upload, depending on the clip length and your connection.",
  },
];

export default function Page() {
  return (
    <FeaturePage
      path="/features/form-analysis"
      label="Form Analysis"
      title="Root causes, not symptoms."
      intro="Upload a throw and get a written disc golf form analysis built for disc golf: what's working, the main issue and why it happens, the fix, and a drill to make it stick."
      faqs={FAQS}
      ctaTitle="Get the fix for your throw."
    >
      <Band title="A clear breakdown.">
        <Points
          items={[
            { t: "What's working", d: "The parts of your throw to keep, so you don't fix what isn't broken." },
            { t: "The main issue", d: "One priority, not a list of twenty. The thing that costs you the most distance or control." },
            { t: "Why it happens", d: "The root cause in your sequence, so the fix sticks instead of moving the problem." },
            { t: "The fix and a drill", d: "A clear cue and a drill you can take to the field today." },
          ]}
        />
      </Band>
      <Band title="Then see it yourself.">
        <p>
          Every fault is easier to fix once you can see it. Rebuild the same throw with{" "}
          <Link href="/features/3d-throw" className="link">
            3D form analysis
          </Link>{" "}
          and look at it from above, behind or the side at quarter speed.
        </p>
      </Band>
      <Band title="Then ask anything.">
        <p>
          Not sure how to do the drill, or whether your next clip should be from the side or behind? Ask about your
          analysis in plain language, right in the app.
        </p>
      </Band>
    </FeaturePage>
  );
}

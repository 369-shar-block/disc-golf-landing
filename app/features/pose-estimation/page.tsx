import type { Metadata } from "next";
import { FeaturePage, Band, Points } from "@/components/site/FeaturePage";
import { ThrowVideo } from "@/components/site/ThrowVideo";

export const metadata: Metadata = {
  title: "Disc Golf Pose Estimation: Your Body Tracked Through the Throw",
  description:
    "Pose estimation for disc golf. Film a backhand or forehand and see your body tracked in every frame, with the faults that cost you distance. No sensors, no marking by hand. iPhone and Android.",
  alternates: { canonical: "/features/pose-estimation" },
  openGraph: { title: "Disc golf pose estimation: every joint, every frame", url: "/features/pose-estimation" },
};

const FAQS = [
  {
    question: "What is pose estimation in disc golf?",
    answer:
      "Pose estimation is computer vision that finds your joints (shoulders, elbows, hips, knees and so on) in every frame of a video. In Disc Golf Form Analyzer it follows your body through a backhand or forehand and shows you where your form breaks down.",
  },
  {
    question: "What does it look at?",
    answer:
      "The whole chain of a throw: posture, reach-back, footwork and plant, the front-leg brace, hips and shoulders, the power pocket, weight shift and the finish, for backhand and forehand.",
  },
  {
    question: "Why are some faults marked as not checked?",
    answer:
      "Some faults can only be seen from certain angles. Rounding, for example, shows up from behind or in front, not from the side. The app only grades what your camera angle can actually show, and tells you which faults need a different angle.",
  },
  {
    question: "Is the skeleton overlay accurate?",
    answer:
      "It is reliable for full-body, well-lit, steady footage with one person in frame. Fast hand motion can blur at standard frame rates, which is why the grading focuses on body positions and sequencing rather than exact hand speed.",
  },
];

export default function Page() {
  return (
    <FeaturePage
      path="/features/pose-estimation"
      label="Pose Estimation"
      visual={<ThrowVideo className="mx-auto h-auto w-full max-w-[380px] rounded-[28px]" />}
      title="Every joint. Every frame."
      intro="Film a backhand or forehand. Pose Estimation follows your body through the whole throw and shows you where your form breaks down, on your own video."
      faqs={FAQS}
      ctaTitle="See your own throw, tracked."
    >
      <Band title="Tracked from step to finish.">
        <p>
          The app finds your joints in every frame and follows them through the reach-back, the pull, the release and the follow-through. What
          matters is how the pieces fit together: what moves first, what follows, and where the power is lost.
        </p>
        <Points
          items={[
            { t: "On your own video", d: "The tracking is drawn on your throw, so a fault is something you see, not something you are told." },
            { t: "Work on these / looks good", d: "Faults are sorted into what to fix now, what already looks right, and what this angle could not show." },
            { t: "Angle-aware", d: "Side-on, behind or in front: only the faults your camera can actually see are graded." },
            { t: "The fix", d: "Every fault comes with a plain explanation, a cue and a drill." },
          ]}
        />
      </Band>

      <Band title="What it looks at.">
        <ul className="divide-y divide-line border-y border-line">
          {[
            ["Posture and reach-back", "side, behind"],
            ["Footwork and plant", "side"],
            ["Front-leg brace", "side, front"],
            ["Hips and shoulders", "front, side"],
            ["Power pocket and pull", "behind, front"],
            ["Weight shift", "side, behind"],
            ["Finish and balance", "any angle"],
          ].map(([t, a]) => (
            <li key={t} className="flex items-baseline justify-between gap-6 py-4">
              <span className="text-[18px] font-medium text-ink">{t}</span>
              <span className="flex-none text-[15px]">{a}</span>
            </li>
          ))}
        </ul>
        <p className="text-[15px]">On the right, the camera angles that show it best.</p>
      </Band>

      <Band title="Get a clean read.">
        <ul className="space-y-3">
          <li>Keep your whole body in frame from the run-up to the follow-through.</li>
          <li>Hold the phone still: a tripod, a bag or a friend. Do not pan or zoom.</li>
          <li>Side-on shows the most faults. Film from behind to check rounding and the power pocket.</li>
          <li>Good light, one person in the shot, and a plain background help the tracking.</li>
        </ul>
      </Band>
    </FeaturePage>
  );
}

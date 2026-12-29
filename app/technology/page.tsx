import type { Metadata } from "next";
import Link from "next/link";
import { FeaturePage, Band, Points } from "@/components/site/FeaturePage";
import { ThrowVideo } from "@/components/site/ThrowVideo";

export const metadata: Metadata = {
  title: "Technology: Machine Learning for Disc Golf Form",
  description:
    "How Disc Golf Form Analyzer reads a throw: machine learning, computer vision and 3D body reconstruction from one phone video, with no sensors and no marking by hand.",
  alternates: { canonical: "/technology" },
  openGraph: { title: "The technology behind Disc Golf Form Analyzer", url: "/technology" },
};

const FAQS = [
  {
    question: "What technology does Disc Golf Form Analyzer use?",
    answer:
      "Machine learning and computer vision. The software finds your joints in each frame of a phone video, follows how they move through the throw, points out where your form breaks down, and can rebuild your body in 3D. We develop it ourselves, from our own research into disc golf throws.",
  },
  {
    question: "Do I need sensors, markers or a special camera?",
    answer: "No. It works from one ordinary phone video. There is nothing to wear, nothing attached to the disc and no positions to mark by hand.",
  },
  {
    question: "Can it be wrong?",
    answer:
      "Yes. One camera has to estimate depth, fast hands blur, and a poor angle hides things. The app only grades what your camera angle can show, but you should still check a flagged fault against your own video.",
  },
  {
    question: "Does it measure disc speed or spin?",
    answer: "No. It reads your body, not the disc. Speed, spin and nose angle need a sensor disc.",
  },
];

const READ = [
  ["/blog/how-disc-golf-form-analysis-software-works", "How disc golf form analysis software works"],
  ["/blog/machine-learning-disc-golf-form", "What machine learning can see in a disc golf throw"],
  ["/blog/automatic-motion-tracking-vs-marking-frames", "Automatic tracking or marking frames by hand"],
  ["/blog/how-one-phone-camera-sees-3d", "How one phone camera sees a throw in 3D"],
  ["/blog/why-camera-angle-changes-form-analysis", "Why the camera angle changes the answer"],
];

export default function Page() {
  return (
    <FeaturePage
      path="/technology"
      label="Technology"
      title="It watches the second you can't."
      intro="A throw happens faster than you can feel it. Disc Golf Form Analyzer uses machine learning and computer vision to follow your whole body through it, from one ordinary phone video."
      visual={<ThrowVideo name="throw" className="mx-auto h-auto w-full max-w-[380px] rounded-[28px]" />}
      faqs={FAQS}
      ctaTitle="Put it on your own throw."
    >
      <Band title="From video to answer.">
        <Points
          items={[
            { t: "It finds you", d: "Computer vision locates your shoulders, elbows, wrists, hips, knees and ankles in the picture, frame after frame." },
            { t: "It follows the motion", d: "A throw is a sequence, not a pose. What matters is what moves first, what follows, and when." },
            { t: "It finds the fault", d: "Where the chain breaks: a front leg that gives way, shoulders that open early, a pull that swings wide." },
            { t: "It explains", d: "You get the fault, the reason behind it and a drill, in words you can use on the field." },
          ]}
        />
      </Band>
      <Band title="A flat video. A whole body.">
        <p>
          From the same clip, a second kind of model estimates your body in three dimensions. That is what lets you film from the side and look from
          above, where the path of the pull is easiest to see.
        </p>
        <p>
          See it in <Link href="/features/3d-throw" className="link">3D Throw</Link>.
        </p>
      </Band>
      <Band title="It knows what it can't see.">
        <p>
          Rounding hides from a side-on camera. A soft front leg hides from behind. Software that grades everything from every angle is guessing at some
          of it.
        </p>
        <p>So each fault is tied to the angles that can show it. If yours can&apos;t, the app says so and tells you where to stand next time.</p>
      </Band>
      <Band id="research" title="Our own research.">
        <p>
          Most form advice is opinion, and ten people will give you ten different ones. We would rather look. We study real throws from real players,
          on ordinary phones, from every angle people actually film from, and measure what separates the ones that work from the ones that leak power.
        </p>
        <p>
          Out of that we are building our own form model, trained on disc golf throws and nothing else. We build for one thing, to be the most accurate form analysis in disc golf: right on
          a shaky phone clip from a real course, not only in a studio. It is coming in the next update. How it works inside stays with us.
        </p>
      </Band>
      <Band title="Read more.">
        <ul className="divide-y divide-line border-y border-line">
          {READ.map(([h, t]) => (
            <li key={h}>
              <Link href={h} className="block py-4 text-[19px] font-medium tracking-[-0.02em] text-ink hover:underline hover:decoration-black/25 hover:underline-offset-4">
                {t}
              </Link>
            </li>
          ))}
        </ul>
      </Band>
    </FeaturePage>
  );
}

import { APP } from "@/lib/seo";
import { Clip } from "./Clip";

// What the live app (2.8.0) does. The three clips are the ones shown inside the app itself.
const STEPS = [
  { n: "app-find", t: "See the leak", d: "8 checks on your backhand, measured against real pro throws. Your video stops where the power gets lost." },
  { n: "app-fixed", t: "See it fixed", d: "Your own throw in 3D, with only that one mistake gone. Then three 3D drills made for it." },
  { n: "app-compare", t: "Compare two throws", d: "Put yours next to a pro, a friend or an older you, on video and in 3D." },
];

export function NextUpdate() {
  return (
    <section data-section="next-update" className="overflow-hidden bg-night pb-24 pt-20 text-white sm:pb-36 sm:pt-28">
      <div className="wrap text-center">
        <p className="text-[17px] font-medium text-[#d7f25a]">New in the app</p>
        <h2 className="display mx-auto mt-3 max-w-3xl !text-white text-[40px] sm:text-[64px]">Where does your power go?</h2>
        <p className="lede mx-auto mt-5 max-w-xl !text-white/70">Our form model was trained on {APP.trainingVideos} videos of disc golf throws.</p>
      </div>
      <ul className="mx-auto mt-14 flex max-w-[68rem] snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] sm:px-8 lg:grid lg:grid-cols-3 lg:gap-8">
        {STEPS.map((s) => (
          <li key={s.n} className="w-[76vw] max-w-[320px] flex-none snap-center lg:w-auto lg:max-w-none">
            <Clip name={s.n} label={`${s.t}: ${s.d}`} height={1440} className="aspect-[8/11] rounded-[28px] object-cover object-top" />
            <h3 className="mt-6 text-[22px] font-semibold tracking-[-0.025em]">{s.t}</h3>
            <p className="mt-1.5 text-[16px] leading-[1.5] text-white/60">{s.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

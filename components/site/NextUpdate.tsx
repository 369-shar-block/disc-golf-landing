import { APP } from "@/lib/seo";
import { Clip } from "./Clip";

// Preview of the next update. NOT in the live app yet: the "Coming in the next update" line must
// stay until it ships. The throw is Shar's; the corrected body is a preview, not a promise.
const STEPS = [
  { n: "power", t: "Power Flow", d: "Follow your power up from the ground and see where it leaks out." },
  { n: "cause", t: "The Root Cause", d: "Three things look wrong. One of them comes first." },
  { n: "perfect", t: "Your Perfect Throw", d: "Your own body, your own throw, with that one thing corrected." },
  { n: "fix", t: "Fix It. Prove It.", d: "One drill. Then film again and unlock the next one." },
];

export function NextUpdate() {
  return (
    <section data-section="next-update" className="overflow-hidden bg-night pb-24 pt-20 text-white sm:pb-36 sm:pt-28">
      <div className="wrap text-center">
        <p className="text-[17px] font-medium text-[#d7f25a]">Coming in the next update</p>
        <h2 className="display mx-auto mt-3 max-w-3xl !text-white text-[40px] sm:text-[64px]">Where does your power go?</h2>
        <p className="lede mx-auto mt-5 max-w-xl !text-white/70">Our form model was trained on {APP.trainingVideos} videos of disc golf throws. This is a preview, on a real throw.</p>
      </div>
      <ul className="mx-auto mt-14 flex max-w-[86rem] snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] sm:px-8 lg:grid lg:grid-cols-4 lg:gap-6">
        {STEPS.map((s) => (
          <li key={s.n} className="w-[76vw] max-w-[320px] flex-none snap-center lg:w-auto lg:max-w-none">
            <Clip name={s.n} label={`${s.t}: ${s.d}`} className="rounded-[28px]" />
            <h3 className="mt-6 text-[22px] font-semibold tracking-[-0.025em]">{s.t}</h3>
            <p className="mt-1.5 text-[16px] leading-[1.5] text-white/60">{s.d}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

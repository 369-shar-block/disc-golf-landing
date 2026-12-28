import { Clip } from "./Clip";

const VIEWS = [
  ["side", "From the side"],
  ["behind", "From behind"],
  ["above", "From above"],
] as const;

// One real throw rebuilt in 3D, three cameras. The orange line is the path of the hand.
export function Views() {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-5">
      {VIEWS.map(([n, t]) => (
        <figure key={n}>
          <Clip name={n} label={`A disc golf backhand rebuilt in 3D, seen ${t.toLowerCase()}, with the path of the hand in orange`} className="rounded-2xl sm:rounded-[28px]" />
          <figcaption className="mt-3 text-center text-[13px] opacity-60 sm:text-[15px]">{t}</figcaption>
        </figure>
      ))}
    </div>
  );
}

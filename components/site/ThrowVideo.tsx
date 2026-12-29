import { Clip } from "./Clip";

// Real throws filmed on a phone, with the tracked body drawn on them. alecia = a creator who gave Shar full rights, throw = Shar.
export function ThrowVideo({ className = "", priority = false, name = "alecia" }: { className?: string; priority?: boolean; name?: "alecia" | "throw" }) {
  return (
    <Clip
      name={name}
      width={name === "throw" ? 928 : 720}
      height={name === "throw" ? 1664 : 1280}
      priority={priority}
      className={className}
      label="A real disc golf backhand filmed on a phone, with thin white lines following the shoulders, arms, hips and legs in every frame"
    />
  );
}

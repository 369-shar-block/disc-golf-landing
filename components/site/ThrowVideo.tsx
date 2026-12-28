import { Clip } from "./Clip";

// Shar's own throw, filmed on a phone, with the tracked body drawn on it.
export function ThrowVideo({ className = "", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Clip
      name="throw"
      width={928}
      height={1664}
      priority={priority}
      className={className}
      label="A real disc golf backhand filmed on a phone, with thin white lines following the shoulders, arms, hips and legs in every frame"
    />
  );
}

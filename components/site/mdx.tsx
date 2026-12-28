import Image from "next/image";
import Link from "next/link";
import { StoreButtons } from "./StoreButtons";

// Components available inside blog MDX.

const FEATURE: Record<string, { href: string; label: string; line: string }> = {
  "pose-estimation": {
    href: "/features/pose-estimation",
    label: "Pose Estimation",
    line: "Film your throw and see your body tracked through it, with the faults that stand out.",
  },
  "3d-throw": {
    href: "/features/3d-throw",
    label: "3D Throw",
    line: "Rebuild your throw in 3D, slow the release to quarter speed and compare two throws side by side.",
  },
  "form-analysis": {
    href: "/features/form-analysis",
    label: "Form Analysis",
    line: "Upload a throw and get the main issue, why it happens, the fix and a drill.",
  },
  caddie: {
    href: "/features/caddie",
    label: "DGFA Caddie",
    line: "Snap a hole and get a disc and a shot picked from the discs in your own bag.",
  },
};

// The in-article anchor for the app. Use where it genuinely helps the reader, at most twice.
export function AppCallout({ feature = "pose-estimation", title, children }: { feature?: keyof typeof FEATURE; title?: string; children?: React.ReactNode }) {
  const f = FEATURE[feature] ?? FEATURE["pose-estimation"];
  return (
    <aside className="not-prose my-12 rounded-[28px] bg-mist p-7 sm:p-9">
      <p className="text-[24px] font-semibold leading-snug tracking-[-0.025em] text-ink">{title ?? "See this in your own form"}</p>
      <div className="mt-2 text-[17px] leading-[1.55] text-mute [&>p]:my-0">{children ?? f.line}</div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
        <StoreButtons where={`blog-callout-${feature}`} />
        <Link href={f.href} className="link text-[16px]">
          How {f.label} works
        </Link>
      </div>
      <p className="mt-5 text-[13px] text-mute">Disc Golf Form Analyzer is made by the team that writes these guides.</p>
    </aside>
  );
}

// A short "the answer" box at the top of an article (answer-first, for readers and AI).
export function Answer({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-10 border-y border-line py-7">
      <p className="!my-0 text-[14px] font-medium text-mute">The short answer</p>
      <div className="mt-2 text-[20px] leading-[1.5] tracking-[-0.018em] text-ink [&>p]:my-0">{children}</div>
    </div>
  );
}

export function Figure({ src, alt, caption, width = 1600, height = 900 }: { src: string; alt: string; caption?: string; width?: number; height?: number }) {
  return (
    <figure className="my-10">
      <Image src={src} alt={alt} width={width} height={height} className="h-auto w-full rounded-[28px]" sizes="(min-width: 768px) 720px, 100vw" />
      {caption && <figcaption className="mt-3 text-center text-[13px] text-mute">{caption}</figcaption>}
    </figure>
  );
}

export const mdxComponents = { AppCallout, Answer, Figure };

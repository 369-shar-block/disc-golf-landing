import Image from "next/image";
import Link from "next/link";

export function Brand({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 ${className}`} aria-label="Disc Golf Form Analyzer home">
      <Image src="/app-icon.webp" alt="" width={26} height={26} className="rounded-[7px]" priority />
      <span className="text-[17px] font-semibold tracking-[-0.03em] text-ink">DGFA</span>
    </Link>
  );
}

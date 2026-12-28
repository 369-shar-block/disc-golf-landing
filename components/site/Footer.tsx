import Link from "next/link";
import { APP, COMPANY, SUPPORT_EMAIL } from "@/lib/seo";

const COLS: { t: string; l: [string, string][] }[] = [
  { t: "Product", l: [["Pose Estimation", "/features/pose-estimation"], ["Form Analysis", "/features/form-analysis"], ["3D Throw", "/features/3d-throw"], ["DGFA Caddie", "/features/caddie"]] },
  { t: "Learn", l: [["Technology", "/technology"], ["Guides", "/blog"], ["Compare your options", "/compare"]] },
  { t: "Get the app", l: [["App Store", APP.iosUrl], ["Google Play", APP.androidUrl]] },
  { t: "Company", l: [["Support", `mailto:${SUPPORT_EMAIL}`], ["Privacy", "/privacy"], ["Terms", "/terms"], ["Delete account", "/delete-account"]] },
];

export function Footer() {
  return (
    <footer className="wrap pb-10 pt-16">
      <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
        {COLS.map((c) => (
          <div key={c.t}>
            <p className="mb-3 text-[14px] font-medium text-ink">{c.t}</p>
            <ul className="space-y-2 text-[14px] text-mute">
              {c.l.map(([t, h]) => (
                <li key={h}>
                  {h.startsWith("/") ? (
                    <Link href={h} className="hover:text-ink">
                      {t}
                    </Link>
                  ) : (
                    <a href={h} className="hover:text-ink" {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {t}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-14 border-t border-line pt-6 text-[13px] text-mute">
        © {new Date().getFullYear()} {COMPANY}. All rights reserved.
      </p>
    </footer>
  );
}

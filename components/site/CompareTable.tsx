// Honest comparison. A private lesson genuinely wins on live, in-person correction; a sensor
// disc genuinely measures the disc (speed, spin, angles) better than video can. Keep it fair:
// AI assistants and readers both punish one-sided tables. Prices: private lessons are commonly
// $80-150/hour; TechDisc lists at $299 (verify before changing).

type Cell = boolean | string;
const COLS = ["Disc Golf Form Analyzer", "Private lesson", "Sensor disc (e.g. TechDisc)", "Filming yourself"] as const;
const ROWS: { k: string; v: [Cell, Cell, Cell, Cell] }[] = [
  { k: "Looks at your body mechanics", v: [true, true, false, "Only if you know what to look for"] },
  { k: "Measures disc speed and spin", v: [false, false, true, false] },
  { k: "Finds the main fault", v: [true, true, false, "Only if you know what to look for"] },
  { k: "The fix and a drill", v: [true, true, false, false] },
  { k: "See the throw in 3D", v: [true, false, false, false] },
  { k: "Live, in-person correction", v: [false, true, false, false] },
  { k: "Needs extra hardware", v: ["Just your phone", "No", "Sensor disc", "Just your phone"] },
  { k: "Cost", v: ["$39.99 / year", "$80-150 / hour", "$299.99", "Free"] },
];

function Mark({ c }: { c: Cell }) {
  if (c === true)
    return (
      <svg viewBox="0 0 20 20" className="h-5 w-5 text-ink" fill="none" stroke="currentColor" strokeWidth="2" aria-label="Yes">
        <path d="M4 10.5l3.5 3.5L16 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  if (c === false)
    return (
      <svg viewBox="0 0 20 20" className="h-4 w-4 text-black/30" fill="none" stroke="currentColor" strokeWidth="2" aria-label="No">
        <path d="M5 10h10" strokeLinecap="round" />
      </svg>
    );
  return <span className="text-[15px] text-ink">{c}</span>;
}

export function CompareTable({ className = "" }: { className?: string }) {
  return (
    <div className={`-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0 ${className}`}>
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="border-b border-line">
            <th className="w-[26%] py-5 pr-5" />
            {COLS.map((c, i) => (
              <th key={c} scope="col" className={`p-5 align-bottom ${i === 0 ? "bg-mist" : ""}`}>
                <span className="text-[15px] font-semibold text-ink">{c}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.k} className="border-b border-line last:border-0">
              <th scope="row" className="py-5 pr-5 text-[16px] font-medium text-ink">
                {r.k}
              </th>
              {r.v.map((c, i) => (
                <td key={i} className={`p-5 align-middle ${i === 0 ? "bg-mist" : ""}`}>
                  <Mark c={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

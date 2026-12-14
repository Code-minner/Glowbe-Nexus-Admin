import { PORTFOLIOS } from "./dashboard-data";

const BAR_SEGMENTS = [
  { pct: 62, color: "#2B4066" },
  { pct: 38, color: "#8A99B1" },
] as const;

export default function PortfolioDistribution() {
  return (
    <section className="rounded-2xl border border-[#EAECF0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <h2 className="text-[16px] font-semibold text-[#101828]">Portfolio distribution (AUM)</h2>

      <div className="mt-5 flex h-2.5 gap-1.5">
        {BAR_SEGMENTS.map((segment) => (
          <span
            key={segment.color}
            className="h-full rounded-full"
            style={{ width: `${segment.pct}%`, backgroundColor: segment.color }}
          />
        ))}
      </div>

      <ul className="mt-5 space-y-4">
        {PORTFOLIOS.map((item) => (
          <li key={item.name} className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-2.5">
              <span
                className="mt-1 h-2.5 w-2.5 shrink-0 rounded-[3px]"
                style={{ backgroundColor: item.color }}
              />
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-[#101828]">
                  {item.name} · {item.metaPct}%
                </p>
                <p className="mt-0.5 text-[12px] text-[#667085]">{item.investments}</p>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-[13px] font-semibold text-[#101828]">{item.amount}</p>
              <p className="mt-0.5 text-[12px] text-[#667085]">{item.aumPct}%</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

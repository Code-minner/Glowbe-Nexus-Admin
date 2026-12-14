import { KPIS } from "./dashboard-data";
import { KPI_ICONS } from "./kpi-icons";

export default function KpiGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {KPIS.map((kpi) => {
        const Icon = KPI_ICONS[kpi.icon];
        return (
          <article
            key={kpi.label}
            className="rounded-2xl border border-[#EAECF0] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] text-[#344054]">
                <Icon />
              </span>
              <p className="text-[13px] font-medium text-[#667085]">{kpi.label}</p>
            </div>

            <p className="mt-3 text-[22px] font-semibold tracking-tight text-[#101828]">{kpi.value}</p>

            <p className="mt-2 text-[12px] leading-[18px]">
              <span className="font-medium text-[#027A48]">{kpi.trend}</span>
              {kpi.trendNote ? <span className="text-[#98A2B3]"> {kpi.trendNote}</span> : null}
            </p>
          </article>
        );
      })}
    </div>
  );
}

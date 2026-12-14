import {
  Chart2Icon,
  MoneyReceiveIcon,
  PeopleGroupIcon,
  ReceiptIcon,
} from "./kpi-icons";
import { REPORT_KPIS } from "./reports-data";

const ICONS = {
  receipt: ReceiptIcon,
  "money-receive": MoneyReceiveIcon,
  "people-group": PeopleGroupIcon,
  "chart-2": Chart2Icon,
} as const;

export default function ReportsKpiGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {REPORT_KPIS.map((kpi) => {
        const Icon = ICONS[kpi.icon];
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
              <span className="text-[#98A2B3]"> {kpi.trendNote}</span>
            </p>
          </article>
        );
      })}
    </div>
  );
}

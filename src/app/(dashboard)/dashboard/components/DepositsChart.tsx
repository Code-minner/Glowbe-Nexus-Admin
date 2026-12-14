import { DEPOSIT_CHART_MAX, DEPOSIT_SERIES } from "./dashboard-data";

const Y_TICKS = [200, 150, 100, 50, 0] as const;
const DEPOSIT_COLOR = "#2B4066";
const WITHDRAWAL_COLOR = "#AAB4C8";

export default function DepositsChart() {
  return (
    <section className="rounded-2xl border border-[#EAECF0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[16px] font-semibold text-[#101828]">
          Deposits vs withdrawals (USD, weekly)
        </h2>
        <div className="flex items-center gap-4 text-[12px] text-[#667085]">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: DEPOSIT_COLOR }} />
            Deposits
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: WITHDRAWAL_COLOR }} />
            Withdrawals
          </span>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <div className="flex w-10 shrink-0 flex-col justify-between pb-7 text-right text-[11px] leading-none text-[#98A2B3]">
          {Y_TICKS.map((tick) => (
            <span key={tick}>{tick === 0 ? "$0" : `$${tick}k`}</span>
          ))}
        </div>

        <div className="relative min-w-0 flex-1">
          <div className="pointer-events-none absolute inset-x-0 top-0 bottom-7 flex flex-col justify-between">
            {Y_TICKS.map((tick) => (
              <div
                key={tick}
                className={`w-full border-t ${tick === 0 ? "border-[#EAECF0]" : "border-[#F2F4F7]"}`}
              />
            ))}
          </div>

          <div className="relative flex h-[240px] items-end gap-1.5 sm:gap-2.5">
            {DEPOSIT_SERIES.map((point) => (
              <div key={point.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                <div className="flex h-[220px] w-full items-end justify-center gap-[3px]">
                  <span
                    className="w-[45%] max-w-[18px] rounded-t-[3px]"
                    style={{
                      height: `${(point.deposits / DEPOSIT_CHART_MAX) * 100}%`,
                      backgroundColor: DEPOSIT_COLOR,
                    }}
                    title={`Deposits ${point.label}: $${point.deposits}k`}
                  />
                  <span
                    className="w-[45%] max-w-[18px] rounded-t-[3px]"
                    style={{
                      height: `${(point.withdrawals / DEPOSIT_CHART_MAX) * 100}%`,
                      backgroundColor: WITHDRAWAL_COLOR,
                    }}
                    title={`Withdrawals ${point.label}: $${point.withdrawals}k`}
                  />
                </div>
                <span
                  className={`h-5 text-[11px] leading-5 text-[#98A2B3] ${
                    point.showLabel ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {point.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

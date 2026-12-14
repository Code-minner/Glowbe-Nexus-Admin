import { REVENUE_LEGEND, REVENUE_MAX, REVENUE_SERIES } from "./reports-data";

const COLORS = {
  courses: "#284169",
  mentorship: "#6E829B",
  consultations: "#B9C3CD",
} as const;

export default function RevenueByProduct() {
  return (
    <section className="rounded-2xl border border-[#EAECF0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-6">
      <h2 className="text-[16px] font-semibold text-[#101828]">Revenue by product (USD)</h2>

      <div className="relative mt-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 bottom-7 flex flex-col justify-between">
          {[0, 1, 2, 3, 4].map((tick) => (
            <div
              key={tick}
              className={`w-full border-t ${tick === 4 ? "border-[#EAECF0]" : "border-[#F2F4F7]"}`}
            />
          ))}
        </div>

        <div className="relative flex h-[260px] items-end gap-3 sm:gap-5">
          {REVENUE_SERIES.map((point) => {
            const total = point.courses + point.mentorship + point.consultations;
            return (
              <div key={point.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                <div
                  className="flex w-full max-w-[44px] flex-col justify-end overflow-hidden rounded-t-[4px]"
                  style={{ height: `${(total / REVENUE_MAX) * 220}px` }}
                >
                  <span
                    className="w-full"
                    style={{
                      height: `${(point.consultations / total) * 100}%`,
                      backgroundColor: COLORS.consultations,
                    }}
                  />
                  <span
                    className="w-full"
                    style={{
                      height: `${(point.mentorship / total) * 100}%`,
                      backgroundColor: COLORS.mentorship,
                    }}
                  />
                  <span
                    className="w-full"
                    style={{
                      height: `${(point.courses / total) * 100}%`,
                      backgroundColor: COLORS.courses,
                    }}
                  />
                </div>
                <span className="h-5 text-[11px] leading-5 text-[#98A2B3]">{point.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-start gap-4 text-[12px] text-[#667085]">
        {REVENUE_LEGEND.map((item) => (
          <span key={item.key} className="inline-flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-[2px]"
              style={{ backgroundColor: item.color }}
            />
            {item.label}
          </span>
        ))}
      </div>
    </section>
  );
}

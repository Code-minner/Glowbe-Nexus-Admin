"use client";

import { useState } from "react";
import { DocumentDownloadIcon, ExportSquareIcon } from "./kpi-icons";
import ExportReportModal from "./ExportReportModal";

type Tab = "Overview" | "Reports";
type OverviewRange = "7 days" | "30 days" | "90 days" | "12 months";
type ReportRange = "Month" | "Quarter" | "Year" | "Custom";
type Range = OverviewRange | ReportRange;

const OVERVIEW_RANGES: OverviewRange[] = ["7 days", "30 days", "90 days", "12 months"];
const REPORT_RANGES: ReportRange[] = ["Month", "Quarter", "Year", "Custom"];

export default function DashboardTop({
  tab,
  range,
  onTabChange,
  onRangeChange,
}: {
  tab: Tab;
  range: Range;
  onTabChange: (tab: Tab) => void;
  onRangeChange: (range: Range) => void;
}) {
  const isReports = tab === "Reports";
  const [exportOpen, setExportOpen] = useState(false);

  return (
    <>
      <div className="space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <h1 className="font-dm text-[28px] font-semibold tracking-tight text-[#17253B]">
              {isReports ? "Dashboard" : "Good morning, Tolu"}
            </h1>
            <p
              className={`mt-1.5 font-dm text-[16px] leading-6 tracking-[-0.02em] text-[#6C6C6C] ${
                isReports ? "max-w-[520px]" : "max-w-[377px]"
              }`}
            >
              {isReports
                ? "Revenue, money flow, growth of the user base and product sales."
                : "Here\u2019s what needs your attention today, 01 Dec 2026."}
            </p>
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-3 lg:mt-2">
            {isReports ? (
              <>
                <div className="flex items-center gap-1 rounded-full bg-[#F9F9F9] p-1">
                  {REPORT_RANGES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onRangeChange(item)}
                      className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition ${
                        range === item
                          ? "bg-white text-[#101828] shadow-[0_1px_3px_rgba(16,24,40,0.12)]"
                          : "text-[#667085] hover:text-[#101828]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setExportOpen(true)}
                  className="inline-flex h-9 w-[125px] items-center justify-center gap-2.5 rounded-lg bg-[#2A446B] px-3 py-2 text-[13px] font-medium text-white hover:bg-[#243c5e]"
                >
                  <ExportSquareIcon />
                  Export CSV
                </button>
              </>
            ) : (
              <>
                <div className="flex h-10 w-[342px] max-w-full items-center gap-1 rounded-[100px] bg-[#F9F9F9] p-1">
                  {OVERVIEW_RANGES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onRangeChange(item)}
                      className={`h-full flex-1 rounded-full px-2 text-[13px] font-medium transition ${
                        range === item
                          ? "bg-white text-[#101828] shadow-[0_1px_3px_rgba(16,24,40,0.12)]"
                          : "text-[#667085] hover:text-[#101828]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setExportOpen(true)}
                  className="inline-flex h-9 items-center gap-2.5 rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-[13px] font-medium text-[#344054] hover:bg-[#F9FAFB]"
                >
                  <DocumentDownloadIcon />
                  Export
                </button>
              </>
            )}
          </div>
        </div>

        <div className="border-b border-[#EAECF0]">
          <div className="flex items-center gap-1">
            {(["Overview", "Reports"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => onTabChange(item)}
                className={`relative px-3 py-2.5 text-[14px] font-medium transition ${
                  tab === item ? "text-[#17253B]" : "text-[#667085] hover:text-[#101828]"
                }`}
              >
                {item}
                {tab === item ? (
                  <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-[#17253B]" />
                ) : null}
              </button>
            ))}
          </div>
        </div>
      </div>

      {exportOpen ? <ExportReportModal onClose={() => setExportOpen(false)} /> : null}
    </>
  );
}

export type { Tab, Range, OverviewRange, ReportRange };

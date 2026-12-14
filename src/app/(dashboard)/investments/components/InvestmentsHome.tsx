"use client";

import { useState } from "react";
import { ExportSquareIcon } from "@/app/(dashboard)/dashboard/components/kpi-icons";
import EarlyExitPanel from "./EarlyExitPanel";
import PlansPanel from "./PlansPanel";

type PageTab = "plans" | "early-exit";

const TABS = [
  { key: "plans" as const, label: "Plans" },
  { key: "early-exit" as const, label: "Early-exit notices" },
];

const SUBTITLES: Record<PageTab, string> = {
  plans: "Rates, tenures, minimums and notice period. The contract rate drives all calculations.",
  "early-exit": "Principal-only releases 90 days after notice. Growth stops on the notice date.",
};

export default function InvestmentsHome() {
  const [tab, setTab] = useState<PageTab>("plans");

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-dm text-[24px] font-semibold tracking-[-0.48px] text-black">
            Investments
          </h1>
          <p className="mt-1 max-w-[640px] font-dm text-[16px] leading-6 tracking-[-0.32px] text-[#6C6C6C]">
            {SUBTITLES[tab]}
          </p>
        </div>

        {tab === "plans" ? (
          <button
            type="button"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#1E304C] px-3.5 text-[14px] font-medium tracking-[-0.28px] text-white hover:bg-[#162338]"
          >
            <span className="text-[18px] leading-none">+</span>
            Add plan
          </button>
        ) : (
          <button
            type="button"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E7E7E7] bg-white px-3 py-2 text-[14px] font-medium tracking-[-0.28px] text-black hover:bg-[#F9F9F9]"
          >
            <ExportSquareIcon />
            Export CSV
          </button>
        )}
      </div>

      <div className="border-b border-[#E7E7E7]">
        <div className="flex items-center gap-7">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`relative px-0.5 pb-3 text-[16px] tracking-[-0.32px] transition ${
                tab === item.key
                  ? "font-semibold text-[#2A446B]"
                  : "font-medium text-[#6C6C6C] hover:text-[#242424]"
              }`}
            >
              {item.label}
              {tab === item.key ? (
                <span className="absolute inset-x-0 -bottom-px h-0.5 bg-[#2A446B]" />
              ) : null}
            </button>
          ))}
        </div>
      </div>

      {tab === "plans" ? <PlansPanel /> : null}
      {tab === "early-exit" ? <EarlyExitPanel /> : null}
    </div>
  );
}

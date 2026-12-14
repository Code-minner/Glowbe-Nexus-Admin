"use client";

import { useState } from "react";
import { ExportSquareIcon } from "@/app/(dashboard)/dashboard/components/kpi-icons";
import FxManualOverrideModal from "./FxManualOverrideModal";
import { FX_HISTORY } from "./payments-data";

const FX_HISTORY_FAILED = [
  { time: "09:00", rate: "—", source: "Feed error (timeout)", spread: "—", setBy: "—", error: true },
  { time: "08:00", rate: "—", source: "Feed error (timeout)", spread: "—", setBy: "—", error: true },
  { time: "07:00", rate: "—", source: "Feed error (503)", spread: "—", setBy: "—", error: true },
  { time: "06:00", rate: "₦1,449.80", source: "exchangerate.host", spread: "0%", setBy: "Auto", error: false },
  { time: "05:00", rate: "₦1,447.55", source: "exchangerate.host", spread: "0%", setBy: "Auto", error: false },
];

function WarningTriangleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M9 2.75 16.25 15.5H1.75L9 2.75Z"
        stroke="#D42620"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M9 7.5v3.25" stroke="#D42620" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="9" cy="13" r="0.75" fill="#D42620" />
    </svg>
  );
}

function FxChart() {
  return (
    <section className="rounded-[12px] border border-[#E7E7E7] bg-white p-5">
      <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
        Last 7 days
      </p>
      <div className="relative mt-3 h-[140px] w-full overflow-hidden">
        <svg
          viewBox="0 0 408.657 93.4879"
          fill="none"
          preserveAspectRatio="none"
          className="absolute left-0 top-[17.6px] h-[91.6px] w-full"
          aria-hidden
        >
          <path
            d="M0.300191 92.5341L68.3002 71.134L136.3 80.2341L204.3 36.6341L272.3 16.4341L340.3 26.9341L408.3 0.934052"
            stroke="#2A446B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <div className="mt-3 flex items-center justify-between font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
        <span>Low ₦1,438.20</span>
        <span>High ₦1,452.30</span>
      </div>
    </section>
  );
}

export default function FxRatesPanel() {
  const [spread, setSpread] = useState("0.00");
  const [maxAge, setMaxAge] = useState("6");
  const [manualOverride, setManualOverride] = useState(false);
  const [manualRate, setManualRate] = useState("1,450.00");
  const [feedDown] = useState(true);
  const [overrideModalOpen, setOverrideModalOpen] = useState(false);

  const rateRows = feedDown
    ? ([
        ["Source", "Last good cached rate"],
        ["Fetched", "01 Dec 2026, 06:00 WAT (3h ago)"],
        ["Next refresh", "Retrying every 10 min"],
        ["Spread", "0%"],
        ["Effective display rate", "₦1,449.80"],
      ] as const)
    : ([
        ["Source", "exchangerate.host · mid-market"],
        ["Fetched", "01 Dec 2026, 09:00 WAT"],
        ["Next refresh", "10:00 WAT (hourly)"],
        ["Spread", "0%"],
        ["Effective display rate", "₦1,452.30"],
      ] as const);

  const history = feedDown
    ? FX_HISTORY_FAILED
    : FX_HISTORY.map((row) => ({ ...row, error: false }));

  return (
    <>
      {feedDown ? (
        <div className="flex items-start gap-2.5 rounded-[10px] bg-[#FBE9E9] px-4 py-3">
          <span className="mt-0.5 shrink-0">
            <WarningTriangleIcon />
          </span>
          <p className="font-dm text-[13px] leading-5 tracking-[-0.26px] text-[#C1231D]">
            Live rate feed has failed since 07:00 WAT (3 attempts). Showing the last good rate from
            06:00 WAT. Checkout still works. Rates older than 6 hours will stop being used, so set a
            manual rate if the feed stays down.
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
        <section className="rounded-[12px] border border-[#E7E7E7] bg-white p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">Rate in use</p>
            {feedDown ? (
              <span className="inline-flex rounded-full bg-[#D42620] px-3 py-0.5 text-[14px] text-white">
                Feed down
              </span>
            ) : (
              <span className="inline-flex rounded-full bg-[#E7F5EC] px-3 py-0.5 text-[14px] text-[#0E8938]">
                Live feed healthy
              </span>
            )}
          </div>
          <p className="mt-3 font-dm text-[28px] font-semibold tracking-[-0.56px] text-black">
            {feedDown ? "1 USD = ₦1,449.80" : "1 USD = ₦1,452.30"}
          </p>
          <div className="mt-5 flex flex-col gap-3.5">
            {rateRows.map(([label, value]) => (
              <div key={label} className="flex items-center justify-between gap-4">
                <p className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">{label}</p>
                <p className="text-right font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <FxChart />
      </div>

      <section className="rounded-[12px] border border-[#E7E7E7] bg-white p-5">
        <h3 className="font-dm text-[16px] font-semibold tracking-[-0.32px] text-black">
          Rate controls
        </h3>

        <div className="mt-4 divide-y divide-[#E7E7E7]">
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                Spread over mid-market
              </p>
              <p className="mt-0.5 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                Added on top of the live rate for display. Defaults to 0%.
              </p>
            </div>
            <label className="inline-flex h-10 w-[120px] items-center gap-2 rounded-[10px] border border-[#E7E7E7] px-3">
              <input
                value={spread}
                onChange={(e) => setSpread(e.target.value)}
                className="w-full bg-transparent font-dm text-[14px] text-[#242424] outline-none"
              />
              <span className="text-[14px] text-[#6C6C6C]">%</span>
            </label>
          </div>

          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                Manual override
              </p>
              <p className="mt-0.5 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                Use a fixed rate instead of the live feed. Shown to users as the display rate.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {feedDown || manualOverride ? (
                <label className="inline-flex h-10 w-[120px] items-center gap-1.5 rounded-[10px] border border-[#E7E7E7] px-3">
                  <span className="text-[14px] text-[#6C6C6C]">₦</span>
                  <input
                    value={manualRate}
                    onChange={(e) => setManualRate(e.target.value)}
                    className="w-full bg-transparent font-dm text-[14px] text-[#242424] outline-none"
                  />
                </label>
              ) : null}
              <button
                type="button"
                role="switch"
                aria-checked={manualOverride}
                onClick={() => {
                  if (manualOverride) {
                    setManualOverride(false);
                    return;
                  }
                  setOverrideModalOpen(true);
                }}
                className={`relative h-5 w-9 shrink-0 rounded-full transition ${
                  manualOverride ? "bg-[#2A446B]" : "bg-[#D0D5DD]"
                }`}
              >
                <span
                  className={`absolute top-0.5 size-4 rounded-full bg-white transition ${
                    manualOverride ? "left-[18px]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                Maximum rate age
              </p>
              <p className="mt-0.5 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                After this, a cached rate is no longer used and an override is required.
              </p>
            </div>
            <label className="inline-flex h-10 w-[120px] items-center gap-2 rounded-[10px] border border-[#E7E7E7] px-3">
              <input
                value={maxAge}
                onChange={(e) => setMaxAge(e.target.value)}
                className="w-full bg-transparent font-dm text-[14px] text-[#242424] outline-none"
              />
              <span className="text-[14px] text-[#6C6C6C]">hours</span>
            </label>
          </div>

          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                Alert recipients
              </p>
              <p className="mt-0.5 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                Who&apos;s emailed when the feed is down.
              </p>
            </div>
            <p className="max-w-[280px] text-right font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
              ops@glowbenexus.com, tolu.bakare@glowbenexus.com
            </p>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between gap-3">
        <h3 className="font-dm text-[16px] font-semibold tracking-[-0.32px] text-black">
          Rate history
        </h3>
        <button
          type="button"
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-[#E7E7E7] bg-white px-3 text-[14px] font-medium tracking-[-0.28px] text-black hover:bg-[#F9F9F9]"
        >
          <ExportSquareIcon />
          Export CSV
        </button>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#E7E7E7] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[900px] w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F9F9F9] text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
                <th className="px-5 py-3 font-medium">Time (01 Dec)</th>
                <th className="px-5 py-3 font-medium">Rate</th>
                <th className="px-5 py-3 font-medium">Source</th>
                <th className="px-5 py-3 font-medium">Spread</th>
                <th className="px-5 py-3 font-medium">Set by</th>
              </tr>
            </thead>
            <tbody>
              {history.map((row) => (
                <tr key={row.time} className="border-t border-[#E7E7E7]">
                  <td className="px-5 py-3 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {row.time}
                  </td>
                  <td className="px-5 py-3 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {row.rate}
                  </td>
                  <td
                    className={`px-5 py-3 font-dm text-[14px] tracking-[-0.28px] ${
                      row.error ? "text-[#D42620]" : "text-[#242424]"
                    }`}
                  >
                    {row.source}
                  </td>
                  <td className="px-5 py-3 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {row.spread}
                  </td>
                  <td className="px-5 py-3 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {row.setBy}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {overrideModalOpen ? (
        <FxManualOverrideModal
          manualRate={manualRate}
          lastLiveRate="₦1,449.80 · 06:00 WAT"
          spread={spread}
          onClose={() => setOverrideModalOpen(false)}
          onConfirm={() => {
            setOverrideModalOpen(false);
            setManualOverride(true);
          }}
        />
      ) : null}
    </>
  );
}

"use client";

import { useState } from "react";
import { ExportSquareIcon } from "@/app/(dashboard)/dashboard/components/kpi-icons";
import FxRatesPanel from "./FxRatesPanel";
import TransactionsPanel from "./TransactionsPanel";
import WithdrawalsPanel from "./WithdrawalsPanel";

type PageTab = "withdrawals" | "transactions" | "fx";

const TABS = [
  { key: "withdrawals" as const, label: "Withdrawals" },
  { key: "transactions" as const, label: "Transactions" },
  { key: "fx" as const, label: "FX rates" },
];

const SUBTITLES: Record<PageTab, string> = {
  withdrawals: "Approve or reject wallet withdrawals. Target: decision within 24 hours.",
  transactions: "The ledger for every balance change across wallets, investments and purchases.",
  fx: "The NGN/USD rate used to display dual-currency amounts across the product.",
};

export default function PaymentsHome() {
  const [tab, setTab] = useState<PageTab>("withdrawals");

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-dm text-[24px] font-semibold tracking-[-0.48px] text-black">
            Payments
          </h1>
          <p className="mt-1 max-w-[620px] font-dm text-[16px] leading-6 tracking-[-0.32px] text-[#6C6C6C]">
            {SUBTITLES[tab]}
          </p>
        </div>

        {tab === "fx" ? (
          <button
            type="button"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E7E7E7] bg-white px-3 py-2 text-[14px] font-medium tracking-[-0.28px] text-black hover:bg-[#F9F9F9]"
          >
            Refresh now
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

      {tab === "withdrawals" ? <WithdrawalsPanel /> : null}
      {tab === "transactions" ? <TransactionsPanel /> : null}
      {tab === "fx" ? <FxRatesPanel /> : null}
    </div>
  );
}

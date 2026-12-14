"use client";

import { useMemo, useState } from "react";
import { AttentionEyeIcon } from "@/app/(dashboard)/dashboard/components/attention-icons";
import {
  RISK_STYLES,
  WITHDRAWALS,
  WITHDRAWAL_KPIS,
  WITHDRAWAL_STATUS_STYLES,
  WITHDRAWAL_STATUS_TABS,
  type RiskFlag,
  type Withdrawal,
  type WithdrawalStatus,
} from "./payments-data";
import WithdrawalReviewDrawer from "./WithdrawalReviewDrawer";

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DollarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="8" cy="9.5" r="5.25" stroke="#344054" strokeWidth="1.2" />
      <path
        d="M8 6.75v5.5M9.4 7.85H7.35a1.15 1.15 0 0 0 0 2.3h1.3a1.15 1.15 0 0 1 0 2.3H6.5"
        stroke="#344054"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 4.25 14.5 3.5l-.75 3"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 3.5 11.25 6.75"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function NairaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="8" cy="9.5" r="5.25" stroke="#344054" strokeWidth="1.2" />
      <path
        d="M6.1 6.6v5.8M9.9 6.6v5.8M6.1 6.6 9.9 12.4M6.35 8.85h3.3M6.35 10.15h3.3"
        stroke="#344054"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 4.25 14.5 3.5l-.75 3"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 3.5 11.25 6.75"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function WatchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <rect
        x="5.25"
        y="1.75"
        width="7.5"
        height="2.25"
        rx="0.75"
        stroke="#344054"
        strokeWidth="1.2"
      />
      <rect
        x="5.25"
        y="14"
        width="7.5"
        height="2.25"
        rx="0.75"
        stroke="#344054"
        strokeWidth="1.2"
      />
      <circle cx="9" cy="9" r="4.35" stroke="#344054" strokeWidth="1.2" />
      <path
        d="M9 7.1V9l1.55 1.1"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M9 15s4.5-2.25 4.5-6V4.125L9 2.25 4.5 4.125V9c0 3.75 4.5 6 4.5 6Z"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m6.75 8.75 1.5 1.5 3-3"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <label
      className={`relative inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3 ${className ?? ""}`}
    >
      <span className="sr-only">{label}</span>
      <span
        aria-hidden
        className={`pointer-events-none whitespace-nowrap text-[13px] font-medium text-[#344054] ${
          className ? "min-w-0 flex-1 truncate" : ""
        }`}
      >
        {value}
      </span>
      <span className="pointer-events-none shrink-0 text-[#667085]">
        <ChevronIcon />
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className="absolute inset-0 cursor-pointer appearance-none opacity-0"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function WithdrawalsPanel() {
  const [statusTab, setStatusTab] = useState<WithdrawalStatus>("Pending");
  const [query, setQuery] = useState("");
  const [currency, setCurrency] = useState("Currency: All");
  const [amount, setAmount] = useState("Amount: Any");
  const [risk, setRisk] = useState("Risk: All");
  const [rows, setRows] = useState<Withdrawal[]>(WITHDRAWALS);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((item) => {
      if (item.status !== statusTab) return false;
      if (currency !== "Currency: All" && item.currency !== currency.replace("Currency: ", "")) {
        return false;
      }
      if (risk !== "Risk: All" && item.risk !== (risk.replace("Risk: ", "") as RiskFlag)) {
        return false;
      }
      if (amount !== "Amount: Any") {
        const numeric = Number(item.amount.replace(/[^0-9.]/g, ""));
        if (amount === "Amount: Under $1k" && !(item.currency === "USD" && numeric < 1000)) {
          return false;
        }
        if (
          amount === "Amount: $1k–$5k" &&
          !(item.currency === "USD" && numeric >= 1000 && numeric <= 5000)
        ) {
          return false;
        }
        if (amount === "Amount: Over $5k" && !(item.currency === "USD" && numeric > 5000)) {
          return false;
        }
      }
      if (!q) return true;
      return (
        item.reference.toLowerCase().includes(q) ||
        item.userName.toLowerCase().includes(q) ||
        item.destination.toLowerCase().includes(q) ||
        item.userCode.toLowerCase().includes(q)
      );
    });
  }, [rows, statusTab, query, currency, risk, amount]);

  const selected = selectedId ? (rows.find((r) => r.id === selectedId) ?? null) : null;
  const tabMeta =
    WITHDRAWAL_STATUS_TABS.find((t) => t.key === statusTab) ?? WITHDRAWAL_STATUS_TABS[0];

  function updateStatus(id: string, status: WithdrawalStatus) {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
    setSelectedId(null);
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {WITHDRAWAL_KPIS.map((kpi) => (
          <article
            key={kpi.label}
            className="rounded-[10px] border border-[#E7E7E7] bg-white p-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full bg-[#EAECF0] p-2">
                {kpi.icon === "dollar" ? (
                  <DollarIcon />
                ) : kpi.icon === "naira" ? (
                  <NairaIcon />
                ) : kpi.icon === "watch" ? (
                  <WatchIcon />
                ) : (
                  <ShieldIcon />
                )}
              </span>
              <p className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                {kpi.label}
              </p>
            </div>
            <p className="mt-3.5 font-dm text-[28px] font-semibold tracking-[-0.56px] text-black">
              {kpi.value}
            </p>
            <p className="mt-3.5 font-dm text-[12px] font-medium tracking-[-0.24px] text-[#0E8938]">
              {kpi.trend}
            </p>
          </article>
        ))}
      </div>

      <div className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full bg-[#F9F9F9] p-1">
        {WITHDRAWAL_STATUS_TABS.map((item) => {
          const active = statusTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setStatusTab(item.key);
                setSelectedId(null);
                setQuery("");
                setCurrency("Currency: All");
                setAmount("Amount: Any");
                setRisk("Risk: All");
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[14px] tracking-[-0.28px] transition ${
                active
                  ? "bg-white font-semibold text-black shadow-[0px_1.5px_4px_-1px_rgba(16,25,40,0.07)]"
                  : "font-medium text-[#6C6C6C] hover:text-[#242424]"
              }`}
            >
              {item.label}
              <span
                className={`rounded-full px-1.5 py-px text-[12px] font-medium tracking-[-0.24px] ${
                  active ? "bg-[#EAECF0] text-[#2A446B]" : "bg-[#F9F9F9] text-[#6C6C6C]"
                }`}
              >
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex h-10 w-full max-w-[300px] items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 text-[#98A2B3] sm:w-[300px]">
          <SearchIcon />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by reference, user or account"
            className="min-w-0 flex-1 bg-transparent text-[13px] text-[#101828] outline-none placeholder:text-[#98A2B3]"
          />
        </label>
        <FilterSelect
          label="Currency"
          value={currency}
          options={["Currency: All", "Currency: USD", "Currency: NGN"]}
          onChange={setCurrency}
        />
        <FilterSelect
          label="Amount"
          value={amount}
          options={["Amount: Any", "Amount: Under $1k", "Amount: $1k–$5k", "Amount: Over $5k"]}
          onChange={setAmount}
        />
        <FilterSelect
          label="Risk"
          value={risk}
          className="w-[103px]"
          options={[
            "Risk: All",
            "Risk: None",
            "Risk: Large amount",
            "Risk: Account frozen",
            "Risk: Deposit 2 days ago",
          ]}
          onChange={setRisk}
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-[#E7E7E7] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[1100px] w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F9F9F9] text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
                <th className="px-5 py-3 font-medium">Request</th>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Destination</th>
                <th className="px-5 py-3 font-medium">Risk flags</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const selectedRow = selectedId === item.id;
                return (
                  <tr
                    key={item.id}
                    onDoubleClick={() => setSelectedId(item.id)}
                    className={`cursor-pointer border-t border-[#E7E7E7] ${
                      selectedRow ? "bg-[#EAECF0]" : "bg-white hover:bg-[#F9FAFB]"
                    }`}
                  >
                    <td className="px-5 py-3">
                      <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-black">
                        {item.reference}
                      </p>
                      <p className="mt-0.5 font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                        {item.requestedAgo}
                      </p>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold text-white"
                          style={{ backgroundColor: item.avatarColor }}
                        >
                          {item.initials}
                        </span>
                        <span className="font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                          {item.userName}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                      {item.amount}
                    </td>
                    <td className="px-5 py-3 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                      {item.destination}
                    </td>
                    <td className="px-5 py-3">
                      {item.risk === "None" ? (
                        <span className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                          None
                        </span>
                      ) : (
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-medium ${RISK_STYLES[item.risk]}`}
                        >
                          {item.risk}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex rounded-full px-3 py-0.5 text-[14px] ${WITHDRAWAL_STATUS_STYLES[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      {item.status === "Pending" ? (
                        <button
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className="inline-flex items-center justify-center rounded-lg border border-[#E7E7E7] bg-white px-4 py-2 font-dm text-[14px] font-medium tracking-[-0.28px] text-black hover:bg-[#F9F9F9]"
                        >
                          Review
                        </button>
                      ) : (
                        <button
                          type="button"
                          aria-label={`View ${item.reference}`}
                          onClick={() => setSelectedId(item.id)}
                          className="inline-flex items-center justify-center text-[#667085] hover:opacity-70"
                        >
                          <AttentionEyeIcon />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center font-dm text-[14px] text-[#6C6C6C]"
                  >
                    No withdrawals match these filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#E7E7E7] px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-dm text-[13px] text-[#6C6C6C]">
            {filtered.length === 0
              ? `Showing 0 of ${tabMeta.count} ${tabMeta.noun}`
              : filtered.length === 1
                ? `Showing 1 of ${tabMeta.count} ${tabMeta.noun}`
                : `Showing 1–${filtered.length} of ${tabMeta.count} ${tabMeta.noun}`}
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-lg border border-[#D0D5DD] px-3 text-[13px] font-medium text-[#344054] hover:bg-[#F9FAFB]"
            >
              Previous
            </button>
            <button
              type="button"
              className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg bg-[#17253B] px-2.5 text-[13px] font-medium text-white"
            >
              1
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-lg border border-[#D0D5DD] px-3 text-[13px] font-medium text-[#344054] hover:bg-[#F9FAFB]"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {selected ? (
        <WithdrawalReviewDrawer
          item={selected}
          onClose={() => setSelectedId(null)}
          onUpdateStatus={updateStatus}
        />
      ) : null}
    </>
  );
}

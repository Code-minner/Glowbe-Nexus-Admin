"use client";

import { useMemo, useState } from "react";
import {
  LEDGER,
  TX_STATUS_STYLES,
  TX_TYPE_TABS,
  type LedgerType,
} from "./payments-data";
import TransactionDetailDrawer from "./TransactionDetailDrawer";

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

function TickIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="5.5" stroke="#0E8938" strokeWidth="1.2" />
      <path
        d="m4.5 7.1 1.7 1.7 3.3-3.4"
        stroke="#0E8938"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="5.5" stroke="#6C6C6C" strokeWidth="1.2" />
      <path
        d="M7 6.2V10M7 4v.2"
        stroke="#6C6C6C"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="relative inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3">
      <span className="sr-only">{label}</span>
      <span aria-hidden className="pointer-events-none whitespace-nowrap text-[13px] font-medium text-[#344054]">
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

type TypeTab = "all" | LedgerType;

export default function TransactionsPanel() {
  const [typeTab, setTypeTab] = useState<TypeTab>("all");
  const [query, setQuery] = useState("");
  const [currency, setCurrency] = useState("Currency: All");
  const [status, setStatus] = useState("Status: All");
  const [gateway, setGateway] = useState("Gateway: All");
  const [range, setRange] = useState("Date: Today");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEDGER.filter((item) => {
      if (typeTab !== "all" && item.type !== typeTab) return false;
      if (status !== "Status: All" && item.status !== status.replace("Status: ", "")) {
        return false;
      }
      if (gateway !== "Gateway: All" && item.gateway !== gateway.replace("Gateway: ", "")) {
        return false;
      }
      if (!q) return true;
      return (
        item.reference.toLowerCase().includes(q) ||
        item.userName.toLowerCase().includes(q) ||
        item.typeLabel.toLowerCase().includes(q)
      );
    });
  }, [typeTab, query, status, gateway, currency, range]);

  const tabMeta = TX_TYPE_TABS.find((t) => t.key === typeTab) ?? TX_TYPE_TABS[0];
  const selected = selectedId ? (LEDGER.find((row) => row.id === selectedId) ?? null) : null;

  return (
    <>
      <div className="max-w-full overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="inline-flex min-w-max flex-nowrap items-center gap-1 rounded-full bg-[#F9F9F9] p-1">
          {TX_TYPE_TABS.map((item) => {
            const active = typeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setTypeTab(item.key);
                  setSelectedId(null);
                }}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[14px] tracking-[-0.28px] transition ${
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
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex h-10 w-full max-w-[300px] items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 text-[#98A2B3] sm:w-[300px]">
          <SearchIcon />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reference, gateway ref or user"
            className="min-w-0 flex-1 bg-transparent text-[13px] text-[#101828] outline-none placeholder:text-[#98A2B3]"
          />
        </label>
        <FilterSelect
          label="Gateway"
          value={gateway}
          options={[
            "Gateway: All",
            "Gateway: Stripe",
            "Gateway: Moniepoint",
            "Gateway: Paystack",
            "Gateway: Wallet",
            "Gateway: Admin",
          ]}
          onChange={setGateway}
        />
        <FilterSelect
          label="Status"
          value={status}
          options={["Status: All", "Status: Successful", "Status: Pending", "Status: Failed"]}
          onChange={setStatus}
        />
        <FilterSelect
          label="Currency"
          value={currency}
          options={["Currency: All", "Currency: USD", "Currency: NGN"]}
          onChange={setCurrency}
        />
        <FilterSelect
          label="Date"
          value={range}
          options={["Date: Today", "Date: Last 7 days", "Date: Last 30 days"]}
          onChange={setRange}
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-[#E7E7E7] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[1100px] w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F9F9F9] text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
                <th className="px-5 py-3 font-medium">Reference</th>
                <th className="px-5 py-3 font-medium">Type</th>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Gateway</th>
                <th className="px-5 py-3 font-medium">Webhook</th>
                <th className="px-5 py-3 font-medium">Time</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const selectedRow = selectedId === item.id;
                return (
                <tr
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  onDoubleClick={() => setSelectedId(item.id)}
                  className={`cursor-pointer border-t border-[#E7E7E7] ${
                    selectedRow ? "bg-[#EAECF0]" : "bg-white hover:bg-[#F9FAFB]"
                  }`}
                >
                  <td className="px-5 py-3.5 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {item.reference}
                  </td>
                  <td className="px-5 py-3.5 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {item.typeLabel}
                  </td>
                  <td className="px-5 py-3.5">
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
                  <td
                    className={`px-5 py-3.5 whitespace-nowrap font-dm text-[14px] tracking-[-0.28px] ${
                      item.amountPositive ? "text-[#0E8938]" : "text-[#242424]"
                    }`}
                  >
                    {item.amount}
                  </td>
                  <td className="px-5 py-3.5 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {item.gateway}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                      {item.webhook === "Verified" ? <TickIcon /> : <InfoIcon />}
                      {item.webhook}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {item.time}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-3 py-0.5 text-[14px] ${TX_STATUS_STYLES[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              );
              })}
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-10 text-center font-dm text-[14px] text-[#6C6C6C]"
                  >
                    No transactions match these filters.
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
        <TransactionDetailDrawer item={selected} onClose={() => setSelectedId(null)} />
      ) : null}
    </>
  );
}

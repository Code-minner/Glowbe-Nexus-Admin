"use client";

import { useMemo, useState } from "react";
import {
  EARLY_EXIT_KPIS,
  EARLY_EXIT_NOTICES,
  EARLY_EXIT_STATUS_STYLES,
  EARLY_EXIT_TABS,
  type EarlyExitStatus,
} from "./investments-data";
import EarlyExitNoticeDrawer from "./EarlyExitNoticeDrawer";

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

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"
        stroke="#344054"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.5" stroke="#344054" strokeWidth="1.5" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="6.5" stroke="#2A446B" strokeWidth="1.2" />
      <path d="M8 7v3.5" stroke="#2A446B" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="8" cy="5.25" r="0.75" fill="#2A446B" />
    </svg>
  );
}

/** Iconsax Linear: timer (hourglass) */
function TimerIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 3h11M6.5 21h11"
        stroke="#344054"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 3c0 4.5 4.5 6 4.5 9M16.5 3c0 4.5-4.5 6-4.5 9M7.5 21c0-4.5 4.5-6 4.5-9M16.5 21c0-4.5-4.5-6-4.5-9"
        stroke="#344054"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: money-recive */
function MoneyReceiveIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9.5 13.75c0 .97.75 1.75 1.67 1.75h1.88c.8 0 1.45-.68 1.45-1.53 0-.91-.4-1.24-.99-1.45l-3.01-1.05c-.59-.21-.99-.53-.99-1.45 0-.84.65-1.53 1.45-1.53h1.88c.92 0 1.67.78 1.67 1.75"
        stroke="#344054"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 7.5v9"
        stroke="#344054"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2"
        stroke="#344054"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 3v4h4M22 2l-5 5"
        stroke="#344054"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: chart-2 */
function Chart2Icon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z"
        stroke="#344054"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 18.5c1.1 0 2-.9 2-2v-9c0-1.1-.9-2-2-2s-2 .9-2 2v9a2 2 0 0 0 2 2ZM8.5 18.5c1.1 0 2-.9 2-2V13c0-1.1-.9-2-2-2s-2 .9-2 2v3.5a2 2 0 0 0 2 2Z"
        stroke="#344054"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: calendar */
function CalendarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 2v3M16 2v3M3.5 9.09h17M21 8.5V17c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V8.5c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z"
        stroke="#344054"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.695 13.7h.009M15.695 16.7h.009M11.995 13.7h.01M11.995 16.7h.01M8.294 13.7h.01M8.294 16.7h.01"
        stroke="#344054"
        strokeWidth="2"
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
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="relative inline-flex h-10 min-w-[120px] items-center">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full appearance-none rounded-[10px] border border-[#E7E7E7] bg-white py-2 pl-3 pr-8 text-[13px] font-medium text-[#344054] outline-none focus:border-[#2A446B] focus:ring-2 focus:ring-[#2A446B]/15"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-[#667085]">
        <ChevronIcon />
      </span>
    </label>
  );
}

function KpiIcon({ icon }: { icon: (typeof EARLY_EXIT_KPIS)[number]["icon"] }) {
  if (icon === "money-receive") return <MoneyReceiveIcon />;
  if (icon === "chart-2") return <Chart2Icon />;
  if (icon === "calendar") return <CalendarIcon />;
  return <TimerIcon />;
}

export default function EarlyExitPanel() {
  const [statusTab, setStatusTab] = useState<EarlyExitStatus>("Pending release");
  const [query, setQuery] = useState("");
  const [currency, setCurrency] = useState("Currency: All");
  const [portfolio, setPortfolio] = useState("Portfolio: All");
  const [release, setRelease] = useState("Release: Next 30 days");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EARLY_EXIT_NOTICES.filter((item) => {
      if (item.status !== statusTab) return false;
      if (!q) return true;
      return (
        item.investmentId.toLowerCase().includes(q) ||
        item.userName.toLowerCase().includes(q) ||
        item.planLabel.toLowerCase().includes(q)
      );
    });
  }, [statusTab, query, currency, portfolio, release]);

  const tabMeta = EARLY_EXIT_TABS.find((t) => t.key === statusTab) ?? EARLY_EXIT_TABS[0];
  const selected = selectedId
    ? (EARLY_EXIT_NOTICES.find((row) => row.id === selectedId) ?? null)
    : null;

  return (
    <>
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {EARLY_EXIT_KPIS.map((kpi) => (
          <article
            key={kpi.label}
            className="rounded-[10px] border border-[#E7E7E7] bg-white p-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-full bg-[#EAECF0] p-2">
                <KpiIcon icon={kpi.icon} />
              </span>
              <p className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">{kpi.label}</p>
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
        {EARLY_EXIT_TABS.map((item) => {
          const active = statusTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setStatusTab(item.key)}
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
        <label className="flex h-10 w-full max-w-[320px] items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 text-[#98A2B3] sm:w-[320px]">
          <SearchIcon />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by investment, user or reference"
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
          label="Portfolio"
          value={portfolio}
          options={[
            "Portfolio: All",
            "Portfolio: Conservative",
            "Portfolio: Balanced",
            "Portfolio: Aggressive",
          ]}
          onChange={setPortfolio}
        />
        <FilterSelect
          label="Release"
          value={release}
          options={["Release: Next 30 days", "Release: Next 7 days", "Release: All"]}
          onChange={setRelease}
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-[#E7E7E7] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[1100px] w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F9F9F9] text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
                <th className="px-5 py-3 font-medium">Investment</th>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Principal to release</th>
                <th className="px-5 py-3 font-medium">Growth forfeited</th>
                <th className="px-5 py-3 font-medium">Notice date</th>
                <th className="px-5 py-3 font-medium">Release date</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  onDoubleClick={() => setSelectedId(item.id)}
                  className="cursor-pointer border-t border-[#E7E7E7] bg-white hover:bg-[#F9FAFB]"
                >
                  <td className="px-5 py-3">
                    <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-black">
                      {item.investmentId}
                    </p>
                    <p className="mt-0.5 font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                      {item.planLabel}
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
                    {item.principal}
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap font-dm text-[14px] tracking-[-0.28px] text-[#D42620]">
                    {item.growthForfeited}
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {item.noticeDate}
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                      {item.releaseDate}
                    </p>
                    <p className="mt-0.5 font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                      {item.releaseHint}
                    </p>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-0.5 text-[14px] ${EARLY_EXIT_STATUS_STYLES[item.status]}`}
                    >
                      {item.statusLabel}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <button
                      type="button"
                      aria-label={`View ${item.investmentId}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedId(item.id);
                      }}
                      className="inline-flex items-center justify-center text-[#344054] hover:opacity-70"
                    >
                      <EyeIcon />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-10 text-center font-dm text-[14px] text-[#6C6C6C]"
                  >
                    No early-exit notices match these filters.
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

      <div className="flex items-start gap-2.5 rounded-[10px] border border-[#E7E7E7] bg-[#F5F7FA] px-4 py-3">
        <span className="mt-0.5 shrink-0">
          <InfoIcon />
        </span>
        <p className="font-dm text-[13px] leading-5 tracking-[-0.26px] text-[#344054]">
          Releases run automatically at 00:05 WAT on the release date and credit principal only to
          the user&apos;s available balance in the same currency. A user can cancel before release;
          growth is then restored in full. Failed releases appear at the top with a Retry button.
        </p>
      </div>
    </div>
    {selected ? (
      <EarlyExitNoticeDrawer item={selected} onClose={() => setSelectedId(null)} />
    ) : null}
    </>
  );
}

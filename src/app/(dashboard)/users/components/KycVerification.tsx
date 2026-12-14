"use client";

import { useMemo, useState } from "react";
import { AttentionEyeIcon } from "@/app/(dashboard)/dashboard/components/attention-icons";
import CountryFlag from "./CountryFlag";
import KycReviewDrawer from "./KycReviewDrawer";
import {
  KYC_CASES,
  KYC_STATUS_TABS,
  type KycCase,
  type KycCaseStatus,
} from "./kyc-data";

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

function WarningIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M9 1.5 15.062 5v8L9 16.5 2.938 13V5L9 1.5Z"
        stroke="#AD7311"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 6.25V9.5"
        stroke="#AD7311"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M9 12.15h.008"
        stroke="#AD7311"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function DangerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M7.227 2.24 1.38 12.48C1.053 13.053 1.467 13.76 2.153 13.76h11.694c.686 0 1.1-.707.773-1.28L8.773 2.24c-.34-.6-1.206-.6-1.546 0Z"
        stroke="#DD9316"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 5.867V8.8"
        stroke="#DD9316"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M8 11.2h.007"
        stroke="#DD9316"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SuccessCheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="6.25" stroke="#0E8938" strokeWidth="1.2" />
      <path
        d="m5.2 8.1 1.9 1.9 3.7-3.8"
        stroke="#0E8938"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProviderResultIcon({ status }: { status: KycCaseStatus }) {
  if (status === "approved") return <SuccessCheckIcon />;
  return <DangerIcon />;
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

export default function KycVerification() {
  const [statusTab, setStatusTab] = useState<KycCaseStatus>("needs_review");
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("Country: All");
  const [idType, setIdType] = useState("ID type: All");
  const [submitted, setSubmitted] = useState("Submitted: Last 7 days");
  const [cases, setCases] = useState<KycCase[]>(KYC_CASES);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cases.filter((item) => {
      if (item.status !== statusTab) return false;
      if (country !== "Country: All" && item.country !== country.replace("Country: ", "")) {
        return false;
      }
      if (idType !== "ID type: All" && item.idType !== idType.replace("ID type: ", "")) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.dojahRef.toLowerCase().includes(q) ||
        item.userCode.toLowerCase().includes(q)
      );
    });
  }, [cases, statusTab, query, country, idType]);

  const selectedCase = selectedId
    ? (cases.find((item) => item.id === selectedId) ?? null)
    : null;

  const activeTabMeta =
    KYC_STATUS_TABS.find((item) => item.key === statusTab) ?? KYC_STATUS_TABS[0];

  function handleDecide(
    id: string,
    decision: "approved" | "rejected",
    reason: string,
  ) {
    setCases((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: decision,
              providerResult:
                decision === "approved"
                  ? "Approved by admin"
                  : "Rejected by admin",
              providerDecisionDetail: reason,
              history: [
                {
                  title:
                    decision === "approved"
                      ? `Approved · ${reason}`
                      : `Rejected · ${reason}`,
                  at: "Just now",
                },
                ...item.history,
              ],
            }
          : item,
      ),
    );
    setSelectedId(null);
  }

  function handleGrantAttempt(id: string, extraAttempts: number, reason: string) {
    setCases((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const match = item.attempts.match(/(\d+)\s+of\s+(\d+)/i);
        const used = match ? Number(match[1]) : 0;
        const total = match ? Number(match[2]) + extraAttempts : extraAttempts;
        const nextAttempts = `${used} of ${total}`;
        return {
          ...item,
          attempts: nextAttempts,
          attemptsDetail: `${nextAttempts} this month`,
          history: [
            {
              title: `Granted ${extraAttempts} extra attempt${extraAttempts === 1 ? "" : "s"} · ${reason}`,
              at: "Just now",
            },
            ...item.history,
          ],
        };
      }),
    );
  }

  return (
    <>
      <div className="flex w-full items-start gap-2.5 rounded-[10px] bg-[#FEF6E8] px-3.5 py-3">
        <WarningIcon />
        <p className="min-w-0 flex-1 font-dm text-[12px] leading-5 tracking-[-0.24px] text-[#AD7311]">
          Dojah webhooks healthy · last event 2 min ago. 3 checks have been pending for
          more than 2 hours; automatic retries are running and the team has been alerted.
        </p>
      </div>

      <div className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full bg-[#F9F9F9] p-1">
        {KYC_STATUS_TABS.map((item) => {
          const active = statusTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setStatusTab(item.key);
                setSelectedId(null);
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
            placeholder="Search by name, email or Dojah reference"
            className="min-w-0 flex-1 bg-transparent text-[13px] text-[#101828] outline-none placeholder:text-[#98A2B3]"
          />
        </label>

        <FilterSelect
          label="Country"
          value={country}
          options={[
            "Country: All",
            "Country: Nigeria",
            "Country: Ghana",
            "Country: United Kingdom",
            "Country: Portugal",
          ]}
          onChange={setCountry}
        />
        <FilterSelect
          label="ID type"
          value={idType}
          options={[
            "ID type: All",
            "ID type: BVN",
            "ID type: NIN",
            "ID type: Passport (GH)",
            "ID type: Passport (UK)",
            "ID type: Passport (PT)",
          ]}
          onChange={setIdType}
        />
        <FilterSelect
          label="Submitted"
          value={submitted}
          options={[
            "Submitted: Last 7 days",
            "Submitted: Last 30 days",
            "Submitted: Any time",
          ]}
          onChange={setSubmitted}
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-[#E7E7E7] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[1100px] w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F9F9F9] text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">ID type</th>
                <th className="px-5 py-3 font-medium">Dojah reference</th>
                <th className="px-5 py-3 font-medium">Attempts</th>
                <th className="px-5 py-3 font-medium">Provider result</th>
                <th className="px-5 py-3 font-medium">Submitted</th>
                <th className="px-5 py-3 font-medium">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => {
                const selected = selectedId === item.id;
                return (
                  <tr
                    key={item.id}
                    onDoubleClick={() => setSelectedId(item.id)}
                    className={`cursor-pointer border-t border-[#E7E7E7] ${
                      selected ? "bg-[#EAECF0]" : "bg-white hover:bg-[#F9FAFB]"
                    }`}
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold tracking-[-0.24px] text-white"
                          style={{ backgroundColor: item.avatarColor }}
                        >
                          {item.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-dm text-[14px] font-medium tracking-[-0.28px] text-black">
                            {item.name}
                          </p>
                          <p className="truncate font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                            {item.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <CountryFlag code={item.countryCode} size={16} />
                        <span className="whitespace-nowrap font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                          {item.idType}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                      {item.dojahRef}
                    </td>
                    <td className="px-5 py-3 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                      {item.attempts}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex max-w-[276px] items-center gap-2.5">
                        <ProviderResultIcon status={item.status} />
                        <p className="truncate font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                          {item.providerResult}
                        </p>
                      </div>
                    </td>
                    <td className="px-5 py-3 whitespace-nowrap font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                      {item.submitted}
                    </td>
                    <td className="px-5 py-3">
                      {item.status === "needs_review" ? (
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
                          aria-label={`View ${item.name}`}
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
                    No KYC cases match these filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#E7E7E7] px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-dm text-[13px] text-[#6C6C6C]">
            {(() => {
              const end = filtered.length;
              if (end === 0) {
                return `Showing 0 of ${activeTabMeta.count} ${activeTabMeta.noun}`;
              }
              if (end === 1) {
                return `Showing 1 of ${activeTabMeta.count} ${activeTabMeta.noun}`;
              }
              return `Showing 1–${end} of ${activeTabMeta.count} ${activeTabMeta.noun}`;
            })()}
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

      {selectedCase ? (
        <KycReviewDrawer
          kycCase={selectedCase}
          onClose={() => setSelectedId(null)}
          onDecide={handleDecide}
          onGrantAttempt={handleGrantAttempt}
        />
      ) : null}
    </>
  );
}

"use client";

import { useMemo, useState } from "react";
import { AttentionEyeIcon } from "@/app/(dashboard)/dashboard/components/attention-icons";
import {
  PRIVATE_APPLICATIONS,
  PRIVATE_TABS,
  type PrivateApplication,
  type PrivateStatus,
} from "./academy-data";
import PrivateApplicationDrawer from "./PrivateApplicationDrawer";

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

/** Iconsax Linear: calendar-tick */
function CalendarTickIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 2v3M16 2v3M3.5 9.09h17M22 19c0 .75-.21 1.46-.58 2.06A3.97 3.97 0 0 1 18 23c-1.01 0-1.93-.37-2.63-1-.31-.26-.58-.58-.79-.94A3.92 3.92 0 0 1 14 19c0-2.21 1.79-4 4-4 1.2 0 2.27.53 3 1.36A4 4 0 0 1 22 19Z"
        stroke="#0E8938"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m16.44 19 .99.99 2.13-1.97"
        stroke="#0E8938"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 8.5v7.86c-.73-.83-1.8-1.36-3-1.36-2.21 0-4 1.79-4 4 0 .75.21 1.46.58 2.06.21.36.48.68.79.94H8c-3.5 0-5-2-5-5V8.5c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z"
        stroke="#0E8938"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.995 13.7h.01M8.294 13.7h.01M8.294 16.7h.01"
        stroke="#0E8938"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: danger */
function DangerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 9v5"
        stroke="#E8C309"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 21.41H5.94c-3.47 0-4.92-2.48-3.24-5.51l3.12-5.62L9 4.72c1.78-3.21 4.7-3.21 6.48 0l3.18 5.56 3.12 5.62c1.68 3.03.22 5.51-3.24 5.51H12v-.001Z"
        stroke="#E8C309"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.995 17h.009"
        stroke="#E8C309"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: clock */
function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10Z"
        stroke="#6C6C6C"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.71 15.18 12 12V7"
        stroke="#6C6C6C"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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

function CalendlyIcon({ tone }: { tone: "ok" | "warn" | "pending" }) {
  if (tone === "ok") return <CalendarTickIcon />;
  if (tone === "warn") return <DangerIcon />;
  return <ClockIcon />;
}

export default function PrivateApplicationsPanel() {
  const [statusTab, setStatusTab] = useState<PrivateStatus>("New");
  const [query, setQuery] = useState("");
  const [capital, setCapital] = useState("Capital range: All");
  const [booking, setBooking] = useState("Booking: All");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRIVATE_APPLICATIONS.filter((item) => {
      if (item.status !== statusTab) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.level.toLowerCase().includes(q) ||
        item.applicationId.toLowerCase().includes(q)
      );
    });
  }, [statusTab, query, capital, booking]);

  const tabMeta = PRIVATE_TABS.find((t) => t.key === statusTab) ?? PRIVATE_TABS[0];
  const selected: PrivateApplication | null = selectedId
    ? (PRIVATE_APPLICATIONS.find((row) => row.id === selectedId) ?? null)
    : null;

  return (
    <>
    <div className="space-y-4">
      <div className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full bg-[#F9F9F9] p-1">
        {PRIVATE_TABS.map((item) => {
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
        <label className="flex h-10 w-full max-w-[280px] items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 text-[#98A2B3] sm:w-[280px]">
          <SearchIcon />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search applicant"
            className="min-w-0 flex-1 bg-transparent text-[13px] text-[#101828] outline-none placeholder:text-[#98A2B3]"
          />
        </label>
        <FilterSelect
          label="Capital range"
          value={capital}
          options={[
            "Capital range: All",
            "Capital range: $5k-$10k",
            "Capital range: $10k-$25k",
            "Capital range: $25k-$50k",
            "Capital range: $50k+",
          ]}
          onChange={setCapital}
        />
        <FilterSelect
          label="Booking"
          value={booking}
          options={["Booking: All", "Booking: Booked", "Booking: Not booked", "Booking: Link sent"]}
          onChange={setBooking}
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-[#E7E7E7] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[1000px] w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F9F9F9] text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
                <th className="px-5 py-3 font-medium">Applicant</th>
                <th className="px-5 py-3 font-medium">Level</th>
                <th className="px-5 py-3 font-medium">Capital range</th>
                <th className="px-5 py-3 font-medium">Fee</th>
                <th className="px-5 py-3 font-medium">Calendly</th>
                <th className="px-5 py-3 font-medium">Applied</th>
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
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold text-white"
                        style={{ backgroundColor: item.avatarColor }}
                      >
                        {item.initials}
                      </span>
                      <div>
                        <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-black">
                          {item.name}
                        </p>
                        <p className="mt-0.5 font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                          {item.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {item.level}
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {item.capitalRange}
                  </td>
                  <td className="px-5 py-3">
                    <span className="inline-flex rounded-full bg-[#0E8938] px-2.5 py-0.5 text-[12px] font-medium text-white">
                      {item.feeLabel}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <CalendlyIcon tone={item.calendlyTone} />
                      <span className="font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                        {item.calendly}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {item.applied}
                  </td>
                  <td className="px-5 py-3">
                    {item.status === "New" ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId(item.id);
                        }}
                        className="inline-flex items-center justify-center rounded-lg border border-[#E7E7E7] bg-white px-4 py-2 font-dm text-[14px] font-medium tracking-[-0.28px] text-black hover:bg-[#F9F9F9]"
                      >
                        Review
                      </button>
                    ) : (
                      <button
                        type="button"
                        aria-label={`View ${item.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId(item.id);
                        }}
                        className="inline-flex items-center justify-center text-[#667085] hover:opacity-70"
                      >
                        <AttentionEyeIcon />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center font-dm text-[14px] text-[#6C6C6C]"
                  >
                    No applications match these filters.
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
          Applications are recorded only after the $50 payment is confirmed. If the Calendly link
          isn&apos;t used within 72 hours, a reminder is sent automatically.
        </p>
      </div>
    </div>
    {selected ? (
      <PrivateApplicationDrawer item={selected} onClose={() => setSelectedId(null)} />
    ) : null}
    </>
  );
}

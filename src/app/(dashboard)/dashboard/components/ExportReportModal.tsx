"use client";

import { useEffect, useState } from "react";
import { DocumentDownloadIcon } from "./kpi-icons";

const REPORT_OPTIONS = [
  "Revenue by period",
  "Deposits & withdrawals",
  "Portfolio distribution",
  "User growth",
  "Product sales summary",
] as const;

const PERIOD_OPTIONS = [
  "01 Oct - 31 Dec 2026",
  "01 Jul - 30 Sep 2026",
  "01 Jan - 31 Mar 2026",
  "01 Jan - 31 Dec 2026",
] as const;

const CURRENCY_OPTIONS = [
  "USD and NGN (separate columns)",
  "USD only",
  "NGN only",
] as const;

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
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

function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 10.5V16M12 7.5v.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SelectField({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-[#344054]">{label}</span>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full appearance-none rounded-lg border border-[#D0D5DD] bg-white py-2.5 pl-3.5 pr-10 text-[14px] text-[#101828] outline-none transition focus:border-[#2A446B] focus:ring-2 focus:ring-[#2A446B]/15"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[#667085]">
          <ChevronIcon />
        </span>
      </div>
    </label>
  );
}

export default function ExportReportModal({ onClose }: { onClose: () => void }) {
  const [report, setReport] = useState<string>(REPORT_OPTIONS[0]);
  const [period, setPeriod] = useState<string>(PERIOD_OPTIONS[0]);
  const [currency, setCurrency] = useState<string>(CURRENCY_OPTIONS[0]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-report-title"
        className="w-full max-w-[440px] rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAECF0] text-[#344054]">
              <DocumentDownloadIcon />
            </span>
            <div className="min-w-0">
              <h2
                id="export-report-title"
                className="text-[16px] font-semibold tracking-tight text-[#101828]"
              >
                Export a report
              </h2>
              <p className="mt-0.5 text-[13px] leading-5 text-[#667085]">
                We{"\u2019"}ll email you a CSV when it{"\u2019"}s ready.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1 text-[#667085] hover:bg-[#F2F4F7] hover:text-[#101828]"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <SelectField
            id="export-report"
            label="Report"
            value={report}
            options={REPORT_OPTIONS}
            onChange={setReport}
          />
          <SelectField
            id="export-period"
            label="Period"
            value={period}
            options={PERIOD_OPTIONS}
            onChange={setPeriod}
          />
          <SelectField
            id="export-currency"
            label="Currency"
            value={currency}
            options={CURRENCY_OPTIONS}
            onChange={setCurrency}
          />
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-[10px] bg-[#EAECF0] px-[14px] py-3 text-[12px] leading-5 text-[#475467]">
          <span className="mt-0.5 shrink-0 text-[#667085]">
            <InfoIcon />
          </span>
          <p>Exports include only data you{"\u2019"}re allowed to see. Each export is logged.</p>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-lg border border-[#D0D5DD] bg-white px-4 text-[14px] font-medium text-[#344054] hover:bg-[#F9FAFB]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-lg bg-[#2A446B] px-4 text-[14px] font-medium text-white hover:bg-[#243c5e]"
          >
            Export CSV
          </button>
        </div>
      </div>
    </div>
  );
}

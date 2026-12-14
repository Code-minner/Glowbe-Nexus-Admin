"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { KycCase } from "./kyc-data";

const EXTRA_ATTEMPT_OPTIONS = ["1", "2", "3"] as const;

function AddCircleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="9" stroke="#2A446B" strokeWidth="1.4" />
      <path
        d="M11 7.5v7M7.5 11h7"
        stroke="#2A446B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AddIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M4 8h8M8 12V4"
        stroke="#242424"
        strokeWidth="1.125"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="m4 6 4 4 4-4"
        stroke="#242424"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoCircleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="9" cy="9" r="7" stroke="#1E304C" strokeWidth="1.2" />
      <path
        d="M9 8.2V12M9 5.8v.2"
        stroke="#1E304C"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function KycGrantAttemptModal({
  kycCase,
  onClose,
  onConfirm,
}: {
  kycCase: KycCase;
  onClose: () => void;
  onConfirm: (extraAttempts: number, reason: string) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [extra, setExtra] = useState<(typeof EXTRA_ATTEMPT_OPTIONS)[number]>("1");
  const [reason, setReason] = useState(
    "Provider liveness issue on 2 attempts, not user error",
  );

  useEffect(() => {
    setMounted(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[140] flex items-center justify-center bg-[#121D2D]/40 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="kyc-grant-title"
        className="w-full max-w-[500px] rounded-2xl bg-white p-6 shadow-[0px_24px_32px_-4px_rgba(16,25,40,0.08),0px_8px_8px_-4px_rgba(16,25,40,0.03)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-3">
            <span className="inline-flex size-[42px] shrink-0 items-center justify-center rounded-[10px] bg-[#EAECF0]">
              <AddCircleIcon />
            </span>
            <div className="min-w-0 flex-1">
              <h2
                id="kyc-grant-title"
                className="font-dm text-[18px] font-semibold leading-7 tracking-[-0.36px] text-black"
              >
                Grant an extra attempt
              </h2>
              <p className="mt-1 font-dm text-[14px] leading-5 tracking-[-0.28px] text-[#6C6C6C]">
                {kycCase.name} has used {kycCase.attempts} attempts this month.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="rounded-full bg-[#F9F9F9] p-2"
            >
              <span className="inline-flex size-4 -rotate-45 items-center justify-center">
                <AddIcon />
              </span>
            </button>
          </div>

          <label className="flex w-full flex-col gap-2">
            <span className="font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
              Extra attempts
            </span>
            <span className="relative">
              <select
                value={extra}
                onChange={(e) =>
                  setExtra(e.target.value as (typeof EXTRA_ATTEMPT_OPTIONS)[number])
                }
                className="h-11 w-full appearance-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 pr-10 font-dm text-[14px] leading-5 tracking-[-0.28px] text-[#242424] outline-none focus:border-[#2A446B]"
              >
                {EXTRA_ATTEMPT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center">
                <ChevronDownIcon />
              </span>
            </span>
          </label>

          <label className="flex w-full flex-col gap-2">
            <span className="inline-flex gap-1 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
              Reason
              <span className="text-[#D42620]" aria-hidden>
                *
              </span>
            </span>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              className="min-h-20 w-full resize-none rounded-[10px] border-[1.5px] border-[#2A446B] bg-white px-3.5 py-3 font-dm text-[14px] leading-6 tracking-[-0.28px] text-[#242424] outline-none focus:ring-2 focus:ring-[#2A446B]/15"
            />
          </label>

          <div className="flex items-start gap-2.5 rounded-[10px] bg-[#F9F9F9] px-3.5 py-3">
            <InfoCircleIcon />
            <p className="min-w-0 flex-1 font-dm text-[12px] leading-5 tracking-[-0.24px] text-[#505050]">
              Each attempt is charged by Dojah.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex h-12 flex-1 items-center justify-center rounded-lg border border-[#E7E7E7] bg-white font-dm text-[16px] font-medium tracking-[-0.32px] text-black hover:bg-[#F9F9F9]"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={!reason.trim()}
              onClick={() => onConfirm(Number(extra), reason.trim())}
              className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#2A446B] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#243c5e] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Grant attempt
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

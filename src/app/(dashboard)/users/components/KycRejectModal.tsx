"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { KycCase } from "./kyc-data";

const REJECT_REASONS = [
  "The name on your BVN doesn’t match your account name.",
  "Your selfie wasn’t clear enough. Please retake it in good lighting.",
  "The ID document you submitted couldn’t be read.",
  "The ID type isn’t supported for your country.",
  "Your details couldn’t be verified. Please try again with a different ID.",
  "Other",
] as const;

function CloseCircleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="9" stroke="#D42620" strokeWidth="1.4" />
      <path
        d="m8 8 6 6M14 8l-6 6"
        stroke="#D42620"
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

function attemptsRemaining(attempts: string) {
  const match = attempts.match(/(\d+)\s+of\s+(\d+)/i);
  if (!match) return null;
  const used = Number(match[1]);
  const total = Number(match[2]);
  if (!Number.isFinite(used) || !Number.isFinite(total)) return null;
  return Math.max(total - used, 0);
}

export default function KycRejectModal({
  kycCase,
  onClose,
  onConfirm,
}: {
  kycCase: KycCase;
  onClose: () => void;
  onConfirm: (userReason: string, internalNote: string) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [userReason, setUserReason] = useState<(typeof REJECT_REASONS)[number]>(
    REJECT_REASONS[0],
  );
  const [internalNote, setInternalNote] = useState(
    "BVN name FATIMAH BELLO; asked user to update profile.",
  );
  const remaining = attemptsRemaining(kycCase.attempts);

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
      className="fixed inset-0 z-[140] flex items-center justify-center bg-[#121D2D]/55 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="kyc-reject-title"
        className="w-full max-w-[500px] rounded-2xl bg-white p-6 shadow-[0px_24px_32px_-4px_rgba(16,25,40,0.08),0px_8px_8px_-4px_rgba(16,25,40,0.03)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-3">
            <span className="inline-flex size-[42px] shrink-0 items-center justify-center rounded-[10px] bg-[#FBE9E9]">
              <CloseCircleIcon />
            </span>
            <div className="min-w-0 flex-1">
              <h2
                id="kyc-reject-title"
                className="font-dm text-[18px] font-semibold leading-7 tracking-[-0.36px] text-black"
              >
                Reject {kycCase.name}&apos;s verification?
              </h2>
              <p className="mt-1 font-dm text-[14px] leading-5 tracking-[-0.28px] text-[#6C6C6C]">
                They&apos;ll see the reason and can resubmit if attempts remain.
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
            <span className="inline-flex gap-1 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
              Reason shown to the user
              <span className="text-[#D42620]" aria-hidden>
                *
              </span>
            </span>
            <span className="relative">
              <select
                value={userReason}
                onChange={(e) =>
                  setUserReason(e.target.value as (typeof REJECT_REASONS)[number])
                }
                className="min-h-11 w-full appearance-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 py-2.5 pr-10 font-dm text-[14px] leading-5 tracking-[-0.28px] text-[#242424] outline-none focus:border-[#2A446B]"
              >
                {REJECT_REASONS.map((option) => (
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
            <span className="font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
              Internal note
            </span>
            <textarea
              value={internalNote}
              onChange={(e) => setInternalNote(e.target.value)}
              rows={3}
              className="min-h-20 w-full resize-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 py-3 font-dm text-[14px] leading-6 tracking-[-0.28px] text-[#242424] outline-none focus:border-[#2A446B]"
            />
          </label>

          <div className="flex items-start gap-2.5 rounded-[10px] bg-[#F9F9F9] px-3.5 py-3">
            <InfoCircleIcon />
            <p className="min-w-0 flex-1 font-dm text-[12px] leading-5 tracking-[-0.24px] text-[#505050]">
              {remaining === null
                ? "Rejections are written to the activity log."
                : remaining === 1
                  ? "1 attempt remains this month. Rejections are written to the activity log."
                  : `${remaining} attempts remain this month. Rejections are written to the activity log.`}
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
              onClick={() => onConfirm(userReason, internalNote.trim())}
              className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#D42620] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#b81f1a]"
            >
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

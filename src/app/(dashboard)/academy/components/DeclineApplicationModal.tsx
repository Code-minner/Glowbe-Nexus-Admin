"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { PrivateApplication } from "./academy-data";

const DECLINE_REASONS = [
  "Not the right fit for Private mentorship",
  "Capital below Private mentorship minimum",
  "Incomplete or inconsistent application",
  "Unable to meet availability expectations",
  "Applicant requested withdrawal",
  "Other",
] as const;

const DEFAULT_MESSAGES: Record<(typeof DECLINE_REASONS)[number], string> = {
  "Not the right fit for Private mentorship":
    "Thank you for your time. We think Premium mentorship is a better fit for your goals right now.",
  "Capital below Private mentorship minimum":
    "Thank you for applying. Private mentorship needs a higher starting capital. Premium mentorship may be a better fit for now.",
  "Incomplete or inconsistent application":
    "Thank you for your interest. We need a clearer picture of your experience and goals before we can offer Private mentorship.",
  "Unable to meet availability expectations":
    "Thank you for applying. Private mentorship needs a steadier weekly commitment than we can match with your availability right now.",
  "Applicant requested withdrawal":
    "As requested, we have declined this Private mentorship application. Your consultation fee remains non-refundable.",
  Other:
    "Thank you for your application. We are unable to offer Private mentorship at this time.",
};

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

export default function DeclineApplicationModal({
  item,
  onClose,
  onConfirm,
}: {
  item: PrivateApplication;
  onClose: () => void;
  onConfirm: (reason: string, message: string) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [reason, setReason] = useState<(typeof DECLINE_REASONS)[number]>(DECLINE_REASONS[0]);
  const [message, setMessage] = useState(DEFAULT_MESSAGES[DECLINE_REASONS[0]]);
  const [touchedMessage, setTouchedMessage] = useState(false);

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

  const canSubmit = reason.trim().length > 0 && message.trim().length > 0;

  return createPortal(
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center bg-[#121D2D]/55 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="decline-application-title"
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
                id="decline-application-title"
                className="font-dm text-[18px] font-semibold leading-7 tracking-[-0.36px] text-black"
              >
                Decline {item.name}&apos;s application?
              </h2>
              <p className="mt-1 font-dm text-[14px] leading-5 tracking-[-0.28px] text-[#6C6C6C]">
                The $50 consultation fee is non-refundable.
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
              Reason
              <span className="text-[#D42620]" aria-hidden>
                *
              </span>
            </span>
            <span className="relative">
              <select
                value={reason}
                onChange={(e) => {
                  const next = e.target.value as (typeof DECLINE_REASONS)[number];
                  setReason(next);
                  if (!touchedMessage) {
                    setMessage(DEFAULT_MESSAGES[next]);
                  }
                }}
                className="min-h-11 w-full appearance-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 py-2.5 pr-10 font-dm text-[14px] leading-5 tracking-[-0.28px] text-[#242424] outline-none focus:border-[#2A446B]"
              >
                {DECLINE_REASONS.map((option) => (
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
              Message to applicant
            </span>
            <textarea
              value={message}
              onChange={(e) => {
                setTouchedMessage(true);
                setMessage(e.target.value);
              }}
              rows={3}
              className="min-h-[80px] w-full resize-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 py-3 font-dm text-[14px] leading-6 tracking-[-0.28px] text-[#242424] outline-none focus:border-[#2A446B]"
            />
          </label>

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
              disabled={!canSubmit}
              onClick={() => onConfirm(reason, message.trim())}
              className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#D42620] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#b81f1a] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Decline application
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

function MoneyChangeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <path
        d="M4.5 8.5h9.5a3 3 0 0 0 0-6H12"
        stroke="#2A446B"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 13.5H8a3 3 0 0 0 0 6h1.5"
        stroke="#2A446B"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m14.5 4.5 2-2 2 2M7.5 17.5l-2 2-2-2"
        stroke="#2A446B"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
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

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="9" cy="9" r="7" stroke="#2A446B" strokeWidth="1.2" />
      <path
        d="M9 8.2V12M9 5.8v.2"
        stroke="#2A446B"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function FxManualOverrideModal({
  manualRate,
  lastLiveRate,
  spread,
  onClose,
  onConfirm,
}: {
  manualRate: string;
  lastLiveRate: string;
  spread: string;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [reason, setReason] = useState(
    "Feed down since 07:00; matches CBN window rate",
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

  const canSubmit = reason.trim().length > 0;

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
        aria-labelledby="fx-manual-override-title"
        className="w-full max-w-[500px] rounded-2xl bg-white p-6 shadow-[0px_24px_32px_-4px_rgba(16,25,40,0.08),0px_8px_8px_-4px_rgba(16,25,40,0.03)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-5">
          <div className="flex items-start gap-3">
            <span className="inline-flex size-[42px] shrink-0 items-center justify-center rounded-[10px] bg-[#EAECF0]">
              <MoneyChangeIcon />
            </span>
            <div className="min-w-0 flex-1">
              <h2
                id="fx-manual-override-title"
                className="font-dm text-[18px] font-semibold leading-7 tracking-[-0.36px] text-black"
              >
                Use a manual rate?
              </h2>
              <p className="mt-1 font-dm text-[14px] leading-5 tracking-[-0.28px] text-[#6C6C6C]">
                This replaces the live feed for display until you turn it off.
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

          <div className="rounded-[10px] border border-[#E7E7E7] bg-[#F9F9F9] px-4 py-3.5">
            <div className="flex items-center justify-between gap-3">
              <span className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                Manual rate
              </span>
              <span className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                1 USD = ₦{manualRate}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-3">
              <span className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                Last live rate
              </span>
              <span className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                {lastLiveRate}
              </span>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-3">
              <span className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">Spread</span>
              <span className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                {spread}%
              </span>
            </div>
          </div>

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
              className="min-h-20 w-full resize-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 py-3 font-dm text-[14px] leading-6 tracking-[-0.28px] text-[#242424] outline-none focus:border-[#2A446B]"
            />
          </label>

          <div className="flex items-start gap-2.5 rounded-[10px] bg-[#F5F7FA] px-3.5 py-3">
            <InfoIcon />
            <p className="min-w-0 flex-1 font-dm text-[12px] leading-5 tracking-[-0.24px] text-[#505050]">
              Only display prices change. Amounts charged at checkout are never converted.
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
              disabled={!canSubmit}
              onClick={() => onConfirm(reason.trim())}
              className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#2A446B] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#243c5e] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Apply override
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

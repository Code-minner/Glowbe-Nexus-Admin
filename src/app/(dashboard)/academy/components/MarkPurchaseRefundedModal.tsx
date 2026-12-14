"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Purchase } from "./academy-data";

const REFUND_REASONS = [
  "Duplicate purchase",
  "Customer requested refund",
  "Accidental purchase",
  "Content not as described",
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

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="9" cy="9" r="7" stroke="#2A446B" strokeWidth="1.2" />
      <path d="M9 8v4" stroke="#2A446B" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="9" cy="6" r="0.8" fill="#2A446B" />
    </svg>
  );
}

export default function MarkPurchaseRefundedModal({
  item,
  onClose,
  onConfirm,
}: {
  item: Purchase;
  onClose: () => void;
  onConfirm: (payload: { reference: string; reason: string }) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [reference, setReference] = useState("RF_PSK_2291840");
  const [reason, setReason] = useState<(typeof REFUND_REASONS)[number]>(REFUND_REASONS[0]);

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

  const canSubmit = reference.trim().length > 0 && reason.trim().length > 0;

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
        aria-labelledby="mark-refunded-title"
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
                id="mark-refunded-title"
                className="font-dm text-[18px] font-semibold leading-7 tracking-[-0.36px] text-black"
              >
                Mark {item.orderId} as refunded?
              </h2>
              <p className="mt-1 font-dm text-[14px] leading-5 tracking-[-0.28px] text-[#6C6C6C]">
                {item.product} · {item.productMeta} · {item.amount} · {item.buyerName}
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
              Gateway refund reference
              <span className="text-[#D42620]" aria-hidden>
                *
              </span>
            </span>
            <input
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              className="h-11 w-full rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
            />
            <span className="font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">
              Refund the payment in Paystack first, then paste its reference here.
            </span>
          </label>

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
                onChange={(e) => setReason(e.target.value as (typeof REFUND_REASONS)[number])}
                className="min-h-11 w-full appearance-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 py-2.5 pr-10 font-dm text-[14px] leading-5 tracking-[-0.28px] text-[#242424] outline-none focus:border-[#2A446B]"
              >
                {REFUND_REASONS.map((option) => (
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

          <div className="flex items-start gap-2.5 rounded-[10px] border border-[#E7E7E7] bg-[#F5F7FA] px-3.5 py-3">
            <span className="mt-0.5 shrink-0">
              <InfoIcon />
            </span>
            <p className="font-dm text-[13px] leading-5 tracking-[-0.26px] text-[#344054]">
              The buyer&apos;s access link will show as revoked in My Purchases, and they&apos;ll get
              an email confirming the refund.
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
              onClick={() =>
                onConfirm({ reference: reference.trim(), reason })
              }
              className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#D42620] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#b81f1a] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Mark as refunded
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

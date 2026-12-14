"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  MENTORSHIP_BILLING_OPTIONS,
  type MentorshipBilling,
  type MentorshipTier,
} from "./academy-data";

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M5 5l10 10M15 5 5 15"
        stroke="#242424"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="m4.5 6.75 4.5 4.5 4.5-4.5"
        stroke="#242424"
        strokeWidth="1.3"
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

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
      {children}
    </p>
  );
}

function Toggle({
  on,
  onChange,
}: {
  on: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
        on ? "bg-[#2A446B]" : "bg-[#D0D0D0]"
      }`}
    >
      <span
        className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-[left]"
        style={{ left: on ? "18px" : "2px" }}
      />
    </button>
  );
}

export default function EditMentorshipDrawer({
  tier,
  enabled,
  onClose,
  onSave,
}: {
  tier: MentorshipTier;
  enabled: boolean;
  onClose: () => void;
  onSave: (next: { enabled: boolean }) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState(tier.name);
  const [priceUsd, setPriceUsd] = useState(tier.priceUsd);
  const [billing, setBilling] = useState<MentorshipBilling>(tier.billing);
  const [benefits, setBenefits] = useState(tier.benefits);
  const [accessLink, setAccessLink] = useState(tier.accessLink);
  const [isPublished, setIsPublished] = useState(enabled);

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[120] flex justify-end">
      <button
        type="button"
        aria-label="Close edit mentorship drawer"
        className="absolute inset-0 bg-[#121D2D]/55"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-mentorship-title"
        className="relative z-10 flex h-full w-full max-w-[560px] flex-col overflow-hidden bg-white shadow-[0px_24px_32px_-4px_rgba(16,25,40,0.08),0px_8px_8px_-4px_rgba(16,25,40,0.03)] sm:my-3 sm:mr-3 sm:h-[calc(100%-24px)] sm:rounded-2xl"
      >
        <div className="flex items-start gap-3 px-6 pt-6">
          <div className="min-w-0 flex-1">
            <h2
              id="edit-mentorship-title"
              className="font-dm text-[20px] font-semibold leading-7 tracking-[-0.4px] text-black"
            >
              Edit {tier.name}
            </h2>
            <p className="mt-1 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
              {tier.membersSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F9F9F9]"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-[18px] overflow-y-auto px-6 py-[18px]">
          <label className="flex flex-col gap-2">
            <FieldLabel>Tier name</FieldLabel>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 w-full rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
            />
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <FieldLabel>Price (USD)</FieldLabel>
              <div className="flex h-11 items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 focus-within:border-[#2A446B]">
                <span className="font-dm text-[16px] tracking-[-0.32px] text-[#6C6C6C]">$</span>
                <input
                  value={priceUsd}
                  onChange={(e) => setPriceUsd(e.target.value.replace(/[^\d.]/g, ""))}
                  className="min-w-0 flex-1 bg-transparent font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none"
                />
              </div>
            </label>
            <label className="relative flex flex-col gap-2">
              <FieldLabel>Billing</FieldLabel>
              <div className="relative">
                <select
                  value={billing}
                  onChange={(e) => setBilling(e.target.value as MentorshipBilling)}
                  className="h-11 w-full appearance-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 pr-10 font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
                >
                  {MENTORSHIP_BILLING_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
                  <ChevronIcon />
                </span>
              </div>
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <FieldLabel>Benefits (shown on the Academy)</FieldLabel>
            <input
              value={benefits}
              onChange={(e) => setBenefits(e.target.value)}
              className="h-11 w-full rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
            />
          </label>

          <label className="flex flex-col gap-2">
            <FieldLabel>Community access link</FieldLabel>
            <input
              value={accessLink}
              onChange={(e) => setAccessLink(e.target.value)}
              className="h-11 w-full rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
            />
            <p className="font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">
              Sent to new members after payment. Changing it updates the link for existing members.
            </p>
          </label>

          <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[#E7E7E7] px-4 py-3.5">
            <div className="min-w-0">
              <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                Published
              </p>
              <p className="mt-0.5 font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">
                Visible on the Academy and open for new members
              </p>
            </div>
            <Toggle on={isPublished} onChange={setIsPublished} />
          </div>

          <div className="flex items-start gap-2.5 rounded-[10px] border border-[#E7E7E7] bg-[#F5F7FA] px-3.5 py-3">
            <span className="mt-0.5 shrink-0">
              <InfoIcon />
            </span>
            <p className="font-dm text-[13px] leading-5 tracking-[-0.26px] text-[#344054]">
              Price changes apply to new subscriptions. Existing members keep their price until they
              cancel.
            </p>
          </div>
        </div>

        <div className="flex gap-3 px-6 pb-6 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 flex-1 items-center justify-center rounded-lg border border-[#E7E7E7] bg-white font-dm text-[16px] font-medium tracking-[-0.32px] text-black hover:bg-[#F9F9F9]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onSave({ enabled: isPublished });
              onClose();
            }}
            className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#2A446B] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#243c5e]"
          >
            Save changes
          </button>
        </div>
      </aside>
    </div>,
    document.body,
  );
}

"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  PRIVATE_BILLING_OPTIONS,
  PRIVATE_STATUS_STYLES,
  type PrivateApplication,
} from "./academy-data";
import DeclineApplicationModal from "./DeclineApplicationModal";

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

function FieldLabel({
  children,
  required,
}: {
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <p className="inline-flex gap-1 font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
      {children}
      {required ? (
        <span className="text-[#D42620]" aria-hidden>
          *
        </span>
      ) : null}
    </p>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <p className="shrink-0 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">{label}</p>
      <p className="min-w-0 text-right font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
        {value}
      </p>
    </div>
  );
}

export default function PrivateApplicationDrawer({
  item,
  onClose,
}: {
  item: PrivateApplication;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [price, setPrice] = useState(item.agreedPrice);
  const [billing, setBilling] = useState<(typeof PRIVATE_BILLING_OPTIONS)[number]>(
    PRIVATE_BILLING_OPTIONS[0],
  );
  const [accessLink, setAccessLink] = useState(item.accessLink);
  const [notes, setNotes] = useState(item.adminNotes);
  const [declineOpen, setDeclineOpen] = useState(false);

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

  const canConvert = price.trim().length > 0 && accessLink.trim().length > 0;

  return createPortal(
    <div className="fixed inset-0 z-[120] flex justify-end">
      <button
        type="button"
        aria-label="Close application drawer"
        className="absolute inset-0 bg-[#121D2D]/55"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="private-application-title"
        className="relative z-10 flex h-full w-full max-w-[580px] flex-col overflow-hidden bg-white shadow-[0px_24px_32px_-4px_rgba(16,25,40,0.08),0px_8px_8px_-4px_rgba(16,25,40,0.03)] sm:my-3 sm:mr-3 sm:h-[calc(100%-24px)] sm:rounded-2xl"
      >
        <div className="flex items-center gap-3 px-6 pt-6">
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold text-white"
            style={{ backgroundColor: item.avatarColor }}
          >
            {item.initials}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2
                id="private-application-title"
                className="font-dm text-[18px] font-semibold tracking-[-0.36px] text-black"
              >
                {item.name}
              </h2>
              <span
                className={`inline-flex h-6 items-center rounded-full px-3 text-[14px] ${PRIVATE_STATUS_STYLES[item.status]}`}
              >
                {item.status}
              </span>
            </div>
            <p className="mt-0.5 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
              {item.applicationId} · {item.appliedDetail}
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

        <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
          <div className="rounded-xl border border-[#E7E7E7] bg-[#F9F9F9] p-4">
            <p className="font-dm text-[14px] font-semibold tracking-[-0.28px] text-black">
              Application answers
            </p>
            <div className="mt-4 flex flex-col gap-3.5">
              <DetailRow label="Email" value={item.email} />
              <DetailRow label="Phone" value={item.phone} />
              <DetailRow label="Professional level" value={item.levelDetail} />
              <DetailRow label="Trading experience" value={item.experience} />
              <DetailRow label="Capital range" value={item.capitalRangeDetail} />
              <DetailRow label="Availability" value={item.availability} />
              <p className="font-dm text-[14px] leading-5 tracking-[-0.28px] text-[#242424]">
                Goals: &ldquo;{item.goals}&rdquo;
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <DetailRow label="Consultation fee" value={item.feeDetail} />
            <DetailRow label="Calendly" value={item.calendlyDetail} />
          </div>

          <div className="flex flex-col gap-4">
            <p className="font-dm text-[14px] font-semibold tracking-[-0.28px] text-black">
              Convert to Private mentorship
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <FieldLabel required>Agreed price</FieldLabel>
                <div className="flex h-11 items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 focus-within:border-[#2A446B]">
                  <span className="font-dm text-[16px] tracking-[-0.32px] text-[#6C6C6C]">$</span>
                  <input
                    value={price}
                    onChange={(e) => setPrice(e.target.value.replace(/[^\d.]/g, ""))}
                    className="min-w-0 flex-1 bg-transparent font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none"
                  />
                  <span className="shrink-0 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                    / month
                  </span>
                </div>
              </label>
              <label className="relative flex flex-col gap-2">
                <FieldLabel>Billing</FieldLabel>
                <div className="relative">
                  <select
                    value={billing}
                    onChange={(e) =>
                      setBilling(e.target.value as (typeof PRIVATE_BILLING_OPTIONS)[number])
                    }
                    className="h-11 w-full appearance-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 pr-10 font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
                  >
                    {PRIVATE_BILLING_OPTIONS.map((option) => (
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
              <FieldLabel required>Community access link</FieldLabel>
              <input
                value={accessLink}
                onChange={(e) => setAccessLink(e.target.value)}
                className="h-11 w-full rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
              />
              <p className="font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">
                Delivered to the member by email and shown in My Purchases.
              </p>
            </label>

            <label className="flex flex-col gap-2">
              <FieldLabel>Admin notes</FieldLabel>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="min-h-[72px] w-full resize-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 py-3 font-dm text-[16px] leading-6 tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
              />
            </label>
          </div>
        </div>

        <div className="flex gap-3 px-6 pb-6 pt-2">
          <button
            type="button"
            onClick={() => setDeclineOpen(true)}
            className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#D42620] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#b81f1a]"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 flex-1 items-center justify-center rounded-lg border border-[#E7E7E7] bg-white font-dm text-[16px] font-medium tracking-[-0.32px] text-black hover:bg-[#F9F9F9]"
          >
            Mark booked
          </button>
          <button
            type="button"
            disabled={!canConvert}
            onClick={onClose}
            className="flex h-12 flex-[1.2] items-center justify-center rounded-lg bg-[#2A446B] px-2 font-dm text-[15px] font-medium tracking-[-0.3px] text-white hover:bg-[#243c5e] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Convert &amp; send link
          </button>
        </div>
      </aside>
      {declineOpen ? (
        <DeclineApplicationModal
          item={item}
          onClose={() => setDeclineOpen(false)}
          onConfirm={() => {
            setDeclineOpen(false);
            onClose();
          }}
        />
      ) : null}
    </div>,
    document.body,
  );
}

"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import KycGrantAttemptModal from "./KycGrantAttemptModal";
import KycRejectModal from "./KycRejectModal";
import type { KycCase } from "./kyc-data";

function LinkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M6.667 8.667a3.333 3.333 0 0 0 5.033.36l1.333-1.333a3.333 3.333 0 0 0-4.713-4.714L7.54 3.76"
        stroke="#2A446B"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.333 7.333a3.333 3.333 0 0 0-5.033-.36L2.967 8.307a3.333 3.333 0 0 0 4.713 4.713L8.46 12.24"
        stroke="#2A446B"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M14 8a6 6 0 1 1-1.5-3.9"
        stroke="#505050"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 2.667V6H10.667"
        stroke="#505050"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AddCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="5.5" stroke="#505050" strokeWidth="1.2" />
      <path
        d="M8 5.333v5.334M5.333 8h5.334"
        stroke="#505050"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const STATUS_CHIP: Record<
  KycCase["status"],
  { label: string; className: string }
> = {
  needs_review: {
    label: "Needs review",
    className: "bg-[#FFFBE7] text-[#E8C309]",
  },
  pending: {
    label: "Pending",
    className: "bg-[#FEF6E8] text-[#AD7311]",
  },
  approved: {
    label: "Approved",
    className: "bg-[#E7F5EC] text-[#0B6B2B]",
  },
  rejected: {
    label: "Rejected",
    className: "bg-[#FBE9E9] text-[#C1231D]",
  },
  resubmit: {
    label: "Resubmit required",
    className: "bg-[#FEF6E8] text-[#AD7311]",
  },
  not_started: {
    label: "Not started",
    className: "bg-[#F9F9F9] text-[#6C6C6C]",
  },
};

export default function KycReviewDrawer({
  kycCase,
  onClose,
  onDecide,
  onGrantAttempt,
}: {
  kycCase: KycCase;
  onClose: () => void;
  onDecide: (id: string, decision: "approved" | "rejected", reason: string) => void;
  onGrantAttempt: (id: string, extraAttempts: number, reason: string) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [reason, setReason] = useState(kycCase.defaultReason);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [grantOpen, setGrantOpen] = useState(false);
  const chip = STATUS_CHIP[kycCase.status];
  const canDecide =
    kycCase.status === "needs_review" ||
    kycCase.status === "pending" ||
    kycCase.status === "resubmit";

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    setReason(kycCase.defaultReason);
  }, [kycCase.id, kycCase.defaultReason]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!mounted) return null;

  const rows = [
    { label: "Dojah reference", value: kycCase.dojahRef },
    { label: "ID type", value: kycCase.idTypeDetail },
    { label: "Matched name", value: kycCase.matchedName },
    { label: "Matched DOB", value: kycCase.matchedDob },
    { label: "Selfie liveness", value: kycCase.liveness },
    { label: "Attempts", value: kycCase.attemptsDetail },
    { label: "Submitted", value: kycCase.submittedAt },
  ];

  return createPortal(
    <div className="fixed inset-0 z-[80] flex justify-end">
      <button
        type="button"
        aria-label="Close review drawer"
        className="absolute inset-0 bg-[#121D2D]/55"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="kyc-review-title"
        className="relative z-[1] flex h-full w-full max-w-[540px] flex-col gap-5 overflow-y-auto bg-white p-6 shadow-[0px_24px_32px_-4px_rgba(16,25,40,0.08),0px_8px_8px_-4px_rgba(16,25,40,0.03)] sm:my-3 sm:mr-3 sm:h-[calc(100%-24px)] sm:rounded-2xl"
      >
        <div className="flex items-center gap-3">
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold tracking-[-0.24px] text-white"
            style={{ backgroundColor: kycCase.avatarColor }}
          >
            {kycCase.initials}
          </span>
          <div className="min-w-0 flex-1">
            <h2
              id="kyc-review-title"
              className="truncate font-dm text-[16px] font-semibold tracking-[-0.32px] text-black"
            >
              {kycCase.name}
            </h2>
            <p className="truncate font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
              {kycCase.email} · {kycCase.userCode}
            </p>
          </div>
          <span
            className={`inline-flex h-6 shrink-0 items-center rounded-full px-3 text-[14px] ${chip.className}`}
          >
            {chip.label}
          </span>
        </div>

        <div className="rounded-xl bg-[#FEF6E8] p-4">
          <p className="font-dm text-[12px] font-medium tracking-[-0.24px] text-[#AD7311]">
            Provider decision
          </p>
          <p className="mt-1.5 font-dm text-[14px] leading-5 tracking-[-0.28px] text-black">
            {kycCase.providerDecisionDetail}
          </p>
        </div>

        <div className="flex w-full flex-col gap-3">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-4">
              <p className="shrink-0 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                {row.label}
              </p>
              <p className="min-w-0 text-right font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                {row.value}
              </p>
            </div>
          ))}
        </div>

        <a
          href="https://dojah.io"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-dm text-[14px] font-medium tracking-[-0.28px] text-[#2A446B] hover:underline"
        >
          <LinkIcon />
          Open case in Dojah dashboard
        </a>

        <p className="font-dm text-[12px] leading-5 tracking-[-0.24px] text-[#6C6C6C]">
          ID images and selfies stay with Dojah. We store only the reference and decision.
        </p>

        <div className="flex w-full flex-col gap-2">
          <p className="font-dm text-[14px] font-semibold tracking-[-0.28px] text-black">
            History
          </p>
          {kycCase.history.map((item) => (
            <div
              key={`${item.title}-${item.at}`}
              className="flex items-start justify-between gap-4"
            >
              <p className="min-w-0 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                {item.title}
              </p>
              <p className="shrink-0 font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                {item.at}
              </p>
            </div>
          ))}
        </div>

        {canDecide ? (
          <div className="flex w-full flex-col gap-2">
            <label
              htmlFor="kyc-decision-reason"
              className="inline-flex items-start gap-1 font-dm text-[14px] font-medium tracking-[-0.28px]"
            >
              <span className="text-[#242424]">Reason for your decision</span>
              <span className="text-[#D42620]">*</span>
            </label>
            <textarea
              id="kyc-decision-reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              className="min-h-[88px] w-full resize-none rounded-[10px] border-[1.5px] border-[#2A446B] bg-white px-3.5 py-3 font-dm text-[16px] leading-6 tracking-[-0.32px] text-[#242424] outline-none focus:ring-2 focus:ring-[#2A446B]/15"
            />
          </div>
        ) : null}

        <div className="min-h-0 flex-1" />

        {canDecide ? (
          <>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 font-dm text-[14px] font-medium tracking-[-0.28px] text-[#505050] hover:text-[#242424]"
              >
                <RefreshIcon />
                Reset verification
              </button>
              <button
                type="button"
                onClick={() => setGrantOpen(true)}
                className="inline-flex items-center gap-1.5 font-dm text-[14px] font-medium tracking-[-0.28px] text-[#505050] hover:text-[#242424]"
              >
                <AddCircleIcon />
                Grant extra attempt
              </button>
            </div>

            <div className="flex w-full gap-3">
              <button
                type="button"
                onClick={() => setRejectOpen(true)}
                className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#FBE9E9] font-dm text-[16px] font-medium tracking-[-0.32px] text-[#C1231D] transition hover:bg-[#f5dede]"
              >
                Reject
              </button>
              <button
                type="button"
                disabled={!reason.trim()}
                onClick={() => onDecide(kycCase.id, "approved", reason.trim())}
                className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#2A446B] font-dm text-[16px] font-medium tracking-[-0.32px] text-white transition hover:bg-[#243c5e] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Approve
              </button>
            </div>

            <p className="text-center font-dm text-[12px] leading-5 tracking-[-0.24px] text-[#6C6C6C]">
              Overrides are written to the activity log with your name and reason.
            </p>
          </>
        ) : null}
      </aside>

      {rejectOpen ? (
        <KycRejectModal
          kycCase={kycCase}
          onClose={() => setRejectOpen(false)}
          onConfirm={(userReason, internalNote) => {
            const detail = internalNote
              ? `${userReason} · ${internalNote}`
              : userReason;
            onDecide(kycCase.id, "rejected", detail);
            setRejectOpen(false);
          }}
        />
      ) : null}

      {grantOpen ? (
        <KycGrantAttemptModal
          kycCase={kycCase}
          onClose={() => setGrantOpen(false)}
          onConfirm={(extraAttempts, grantReason) => {
            onGrantAttempt(kycCase.id, extraAttempts, grantReason);
            setGrantOpen(false);
          }}
        />
      ) : null}
    </div>,
    document.body,
  );
}

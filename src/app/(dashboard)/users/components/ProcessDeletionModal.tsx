"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { walletBalancesLabel, type AdminUser } from "./users-data";

function parseMoney(value: string): number {
  const cleaned = value.replace(/[^0-9.-]/g, "");
  const n = Number.parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function TrashIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M15.75 4.5c-2.318-.23-4.65-.345-6.982-.345-1.313 0-2.625.067-3.938.202L3.75 4.5"
        stroke="#D42620"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m6.375 3.735.203-1.208C6.72 1.725 6.75 1.5 7.778 1.5h2.444c1.028 0 1.065.248 1.2 1.035l.203 1.2"
        stroke="#D42620"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m14.137 6.855-.413 6.398c-.07 1.005-.127 1.897-1.912 1.897H6.188c-1.785 0-1.842-.892-1.912-1.897l-.413-6.398"
        stroke="#D42620"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.763 12.375h2.467M7.148 9.375h3.712"
        stroke="#D42620"
        strokeWidth="1.125"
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
        d="M4 8h8"
        stroke="#242424"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 12V4"
        stroke="#242424"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DangerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 1.667 1.333 13.333h13.334L8 1.667Z"
        stroke="#E8C309"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 6v2.667M8 11.333h.007"
        stroke="#E8C309"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TickCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 14.667A6.667 6.667 0 1 0 8 1.333a6.667 6.667 0 0 0 0 13.334Z"
        stroke="#0E8938"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m5.167 8 1.886 1.887L10.833 6.1"
        stroke="#0E8938"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoCircleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 14.667A6.667 6.667 0 1 0 8 1.333a6.667 6.667 0 0 0 0 13.334Z"
        stroke="#AD7311"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 5.333v.007M8 8v3.333"
        stroke="#AD7311"
        strokeWidth="1.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProcessDeletionModal({
  user,
  requestedOn = "30 Nov 2026",
  onClose,
}: {
  user: AdminUser;
  requestedOn?: string;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);

  const balancesZero =
    parseMoney(user.walletUsd) === 0 && parseMoney(user.walletNgn) === 0;
  const noPending =
    parseMoney(user.usdPending) === 0 && parseMoney(user.ngnPending) === 0;
  const noInvestments = user.investmentsCount === 0;
  const canDelete = balancesZero && noPending && noInvestments;

  const blockMessage = useMemo(() => {
    if (canDelete) {
      return "All deletion checks passed. Confirm to permanently delete this account.";
    }
    const holdings: string[] = [];
    const wallets = walletBalancesLabel(user);
    if (wallets !== "$0.00") holdings.push(wallets);
    if (user.investmentsCount > 0) {
      holdings.push(
        `${user.investmentsCount} investment${user.investmentsCount === 1 ? "" : "s"}`,
      );
    }
    return `This account still holds ${holdings.join(" and ")}. Deletion is blocked until these are settled. You can export the user's data now.`;
  }, [canDelete, user]);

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

  const checks = [
    { ok: balancesZero, label: "Wallet balances must be zero" },
    {
      ok: noInvestments && noPending,
      label: "No active investments or pending withdrawals",
    },
    { ok: true, label: "Identity records will also be deleted at Dojah" },
    {
      ok: true,
      label: "Ledger and tax records are retained as the law requires",
    },
  ] as const;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Process data deletion request"
        className="w-full max-w-[420px] rounded-xl bg-white p-4 shadow-[0px_16px_24px_-4px_rgba(16,25,40,0.08),0px_6px_8px_-4px_rgba(16,25,40,0.04)]"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-3.5">
          <div className="flex items-start gap-2.5">
            <span className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#FBE9E9] p-2">
              <TrashIcon />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-[16px] font-medium leading-6 tracking-[-0.32px] text-black">
                Process data deletion request
              </h2>
              <p className="mt-0.5 text-[13px] leading-5 tracking-[-0.26px] text-[#6C6C6C]">
                Requested by {user.name} on {requestedOn} (NDPR).
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="rounded-full bg-[#F9F9F9] p-1.5"
            >
              <span className="inline-flex size-4 -rotate-45 items-center justify-center">
                <AddIcon />
              </span>
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {checks.map((check) => (
              <div key={check.label} className="flex items-start gap-2.5">
                <span className="mt-0.5 shrink-0">
                  {check.ok ? <TickCircleIcon /> : <DangerIcon />}
                </span>
                <p className="text-[13px] leading-5 tracking-[-0.26px] text-[#242424]">
                  {check.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-2 rounded-lg bg-[#FEF6E8] px-3 py-2.5">
            <span className="mt-0.5 shrink-0">
              <InfoCircleIcon />
            </span>
            <p className="text-[11px] leading-[18px] tracking-[-0.22px] text-[#AD7311]">
              {blockMessage}
            </p>
          </div>

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex flex-1 items-center justify-center rounded-lg border border-[#E7E7E7] bg-white px-4 py-2 text-[14px] font-normal leading-5 tracking-[-0.28px] text-black hover:bg-[#F9F9F9]"
            >
              Export user data
            </button>
            <button
              type="button"
              disabled={!canDelete}
              onClick={onClose}
              className={`flex flex-1 items-center justify-center rounded-lg bg-[#D42620] px-4 py-2 text-[14px] font-medium leading-5 tracking-[-0.28px] text-white ${
                canDelete ? "hover:bg-[#b91f1a]" : "cursor-not-allowed opacity-40"
              }`}
            >
              Delete account
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { TX_STATUS_STYLES, type LedgerTx } from "./payments-data";

function WalletIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M3 5.25h12A1.5 1.5 0 0 1 16.5 6.75v7.5A1.5 1.5 0 0 1 15 15.75H3A1.5 1.5 0 0 1 1.5 14.25v-9A1.5 1.5 0 0 1 3 3.75h9.75"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 10.5h.008"
        stroke="#344054"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TickIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="5.5" stroke="#0E8938" strokeWidth="1.2" />
      <path
        d="m4.5 7.1 1.7 1.7 3.3-3.4"
        stroke="#0E8938"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 2.5v7.5M5.5 7.5 8 10l2.5-2.5M3 12.5h10"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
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

export default function TransactionDetailDrawer({
  item,
  onClose,
}: {
  item: LedgerTx;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);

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
    <div className="fixed inset-0 z-[80] flex justify-end">
      <button
        type="button"
        aria-label="Close transaction drawer"
        className="absolute inset-0 bg-[#121D2D]/55"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="transaction-detail-title"
        className="relative z-[1] flex h-full w-full max-w-[540px] flex-col gap-5 overflow-y-auto bg-white p-6 shadow-[0px_24px_32px_-4px_rgba(16,25,40,0.08),0px_8px_8px_-4px_rgba(16,25,40,0.03)] sm:my-3 sm:mr-3 sm:h-[calc(100%-24px)] sm:rounded-2xl"
      >
        <div className="flex items-center justify-between gap-3">
          <h2
            id="transaction-detail-title"
            className="font-dm text-[18px] font-semibold tracking-[-0.36px] text-black"
          >
            Transaction {item.reference}
          </h2>
          <span
            className={`inline-flex h-6 items-center rounded-full px-3 text-[14px] ${TX_STATUS_STYLES[item.status]}`}
          >
            {item.status}
          </span>
        </div>

        <div className="flex items-center gap-3.5 rounded-xl bg-[#F9F9F9] px-4 py-4">
          <span className="inline-flex size-[34px] shrink-0 items-center justify-center rounded-[10px] bg-white">
            <WalletIcon />
          </span>
          <div className="min-w-0">
            <p
              className={`font-dm text-[28px] font-semibold tracking-[-0.56px] ${
                item.amountPositive ? "text-[#0E8938]" : "text-black"
              }`}
            >
              {item.amount}
            </p>
            <p className="mt-1 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
              {item.summary}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="font-dm text-[14px] font-semibold tracking-[-0.28px] text-black">Gateway</p>
          <DetailRow label="Gateway" value={item.gatewayDetail} />
          <DetailRow label="Gateway reference" value={item.gatewayReference} />
          <DetailRow label="Webhook" value={item.webhookDetail} />
          <DetailRow label="Idempotency key" value={item.idempotencyKey} />
        </div>

        <div className="flex flex-col gap-3">
          <p className="font-dm text-[14px] font-semibold tracking-[-0.28px] text-black">
            Ledger entry
          </p>
          <DetailRow label="Entry" value={item.entry} />
          <DetailRow label="Balance before" value={item.balanceBefore} />
          <DetailRow label="Balance after" value={item.balanceAfter} />
          <DetailRow label="FX rate stored" value={item.fxRate} />
        </div>

        <div className="flex flex-col gap-3">
          <p className="font-dm text-[14px] font-semibold tracking-[-0.28px] text-black">Timeline</p>
          {item.timeline.map((event) => (
            <div key={`${event.label}-${event.time}`} className="flex items-center gap-2.5">
              <TickIcon />
              <p className="min-w-0 flex-1 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                {event.label}
              </p>
              <p className="shrink-0 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                {event.time}
              </p>
            </div>
          ))}
        </div>

        <div className="min-h-0 flex-1" />

        <div className="flex gap-3">
          <button
            type="button"
            className="flex h-12 flex-1 items-center justify-center rounded-lg border border-[#E7E7E7] bg-white font-dm text-[16px] font-medium tracking-[-0.32px] text-black hover:bg-[#F9F9F9]"
          >
            View user
          </button>
          <button
            type="button"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#2A446B] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#243c5e]"
          >
            <DownloadIcon />
            Download receipt
          </button>
        </div>
        <p className="text-center font-dm text-[12px] leading-5 tracking-[-0.24px] text-[#6C6C6C]">
          Ledger entries can&apos;t be edited. To correct a balance, use Manual credit/debit on the
          user.
        </p>
      </aside>
    </div>,
    document.body,
  );
}

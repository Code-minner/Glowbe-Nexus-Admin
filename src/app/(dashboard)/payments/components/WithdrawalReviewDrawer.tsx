"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  WITHDRAWAL_STATUS_STYLES,
  type Withdrawal,
  type WithdrawalStatus,
} from "./payments-data";
import WithdrawalApproveModal from "./WithdrawalApproveModal";
import WithdrawalMarkPaidModal from "./WithdrawalMarkPaidModal";
import WithdrawalRejectModal from "./WithdrawalRejectModal";

function BankIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M2 13.333h12M3.333 13.333V7.333M6.667 13.333V7.333M9.333 13.333V7.333M12.667 13.333V7.333M2.667 7.333h10.666L8 3.333 2.667 7.333Z"
        stroke="#242424"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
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

function ShieldIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M8 13.333s4-2 4-5.333V3.667L8 2 4 3.667V8c0 3.333 4 5.333 4 5.333Z"
        stroke="#0E8938"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m6.2 7.8 1.2 1.2 2.4-2.5"
        stroke="#0E8938"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WithdrawalReviewDrawer({
  item,
  onClose,
  onUpdateStatus,
}: {
  item: Withdrawal;
  onClose: () => void;
  onUpdateStatus: (id: string, status: WithdrawalStatus) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [payout, setPayout] = useState<"api" | "manual">("api");
  const [rejectOpen, setRejectOpen] = useState(false);
  const [approveOpen, setApproveOpen] = useState(false);
  const [markPaidOpen, setMarkPaidOpen] = useState(false);
  const canDecide = item.status === "Pending" || item.status === "Approved";
  const canMarkPaid = item.status === "Processing";
  const modalOpen = rejectOpen || approveOpen || markPaidOpen;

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
      if (e.key === "Escape" && !modalOpen) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, modalOpen]);

  if (!mounted) return null;

  const contextRows = [
    { label: "KYC", value: item.kyc },
    { label: "Account age", value: item.accountAge },
    { label: "Total deposits", value: item.totalDeposits },
    { label: "Last deposit", value: item.lastDeposit },
    { label: "Previous withdrawals", value: item.previousWithdrawals },
    { label: "Available after", value: item.availableAfter },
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
        aria-labelledby="withdrawal-review-title"
        className="relative z-[1] flex h-full w-full max-w-[540px] flex-col gap-5 overflow-y-auto bg-white p-6 shadow-[0px_24px_32px_-4px_rgba(16,25,40,0.08),0px_8px_8px_-4px_rgba(16,25,40,0.03)] sm:my-3 sm:mr-3 sm:h-[calc(100%-24px)] sm:rounded-2xl"
      >
        <div className="flex items-center justify-between gap-3">
          <h2
            id="withdrawal-review-title"
            className="font-dm text-[18px] font-semibold tracking-[-0.36px] text-black"
          >
            Review withdrawal
          </h2>
          <span
            className={`inline-flex h-6 items-center rounded-full px-3 text-[14px] ${WITHDRAWAL_STATUS_STYLES[item.status]}`}
          >
            {item.status}
          </span>
        </div>

        <div className="rounded-xl bg-[#F9F9F9] p-4">
          <p className="font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
            {item.reference} · requested {item.requestedAt}
          </p>
          <p className="mt-1.5 font-dm text-[28px] font-semibold tracking-[-0.56px] text-black">
            {item.amount}
          </p>
          <div className="mt-3 flex items-center gap-2 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
            <BankIcon />
            {item.destinationDetail}
          </div>
          <div className="mt-2 flex items-center gap-2 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
            <TickIcon />
            Account name {item.userName} matches payout details
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="font-dm text-[14px] font-semibold tracking-[-0.28px] text-black">
            User context
          </p>
          <div className="flex items-center gap-2.5">
            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold text-white"
              style={{ backgroundColor: item.avatarColor }}
            >
              {item.initials}
            </span>
            <div>
              <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-black">
                {item.userName}
              </p>
              <p className="font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                {item.userCode} · View profile
              </p>
            </div>
          </div>
          {contextRows.map((row) => (
            <div key={row.label} className="flex items-start justify-between gap-4">
              <p className="shrink-0 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                {row.label}
              </p>
              <p className="min-w-0 text-right font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                {row.value}
              </p>
            </div>
          ))}
          <div className="flex items-center gap-2 rounded-[10px] bg-[#E7F5EC] px-3 py-2.5">
            <ShieldIcon />
            <p className="font-dm text-[14px] tracking-[-0.28px] text-[#0B6B2B]">
              {item.risk === "None" ? "No risk flags" : item.risk}
            </p>
          </div>
        </div>

        {canDecide ? (
          <>
            <div className="flex flex-col gap-3">
              <p className="font-dm text-[14px] font-semibold tracking-[-0.28px] text-black">
                Payout method
              </p>
              {(
                [
                  {
                    key: "api" as const,
                    title: item.payoutMethod,
                    detail: item.payoutDetail,
                  },
                  {
                    key: "manual" as const,
                    title: "Mark as paid manually",
                    detail: "Enter the bank reference after you send the funds.",
                  },
                ] as const
              ).map((option) => {
                const active = payout === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setPayout(option.key)}
                    className={`flex w-full items-center justify-between gap-3 rounded-[10px] border px-3.5 py-3 text-left ${
                      active ? "border-[#2A446B] bg-white" : "border-[#E7E7E7] bg-white"
                    }`}
                  >
                    <span>
                      <span className="block font-dm text-[14px] font-medium tracking-[-0.28px] text-black">
                        {option.title}
                      </span>
                      <span className="mt-0.5 block font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                        {option.detail}
                      </span>
                    </span>
                    <span
                      className={`size-[18px] shrink-0 rounded-full border-2 ${
                        active ? "border-[#2A446B] bg-[#2A446B]" : "border-[#D0D5DD] bg-white"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="min-h-0 flex-1" />

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setRejectOpen(true)}
                className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#FBE9E9] font-dm text-[16px] font-medium tracking-[-0.32px] text-[#C1231D] hover:bg-[#f5dede]"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() =>
                  payout === "manual" ? setMarkPaidOpen(true) : setApproveOpen(true)
                }
                className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#2A446B] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#243c5e]"
              >
                {payout === "manual" ? "Mark as paid" : "Approve & send"}
              </button>
            </div>
            <p className="text-center font-dm text-[12px] leading-5 tracking-[-0.24px] text-[#6C6C6C]">
              {payout === "manual"
                ? "Enter the payment reference from the receipt, then confirm."
                : "Approving asks for your 2FA code, then queues the payout."}
            </p>
          </>
        ) : null}

        {canMarkPaid ? (
          <>
            <div className="min-h-0 flex-1" />
            <button
              type="button"
              onClick={() => setMarkPaidOpen(true)}
              className="flex h-12 w-full items-center justify-center rounded-lg bg-[#2A446B] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#243c5e]"
            >
              Mark as paid
            </button>
            <p className="text-center font-dm text-[12px] leading-5 tracking-[-0.24px] text-[#6C6C6C]">
              Use this when the transfer completed outside the API, or after you paid manually.
            </p>
          </>
        ) : null}
      </aside>

      {rejectOpen ? (
        <WithdrawalRejectModal
          item={item}
          onClose={() => setRejectOpen(false)}
          onConfirm={() => {
            setRejectOpen(false);
            onUpdateStatus(item.id, "Rejected");
          }}
        />
      ) : null}

      {approveOpen ? (
        <WithdrawalApproveModal
          item={item}
          onClose={() => setApproveOpen(false)}
          onConfirm={() => {
            setApproveOpen(false);
            onUpdateStatus(item.id, "Processing");
          }}
        />
      ) : null}

      {markPaidOpen ? (
        <WithdrawalMarkPaidModal
          item={item}
          onClose={() => setMarkPaidOpen(false)}
          onConfirm={() => {
            setMarkPaidOpen(false);
            onUpdateStatus(item.id, "Paid");
          }}
        />
      ) : null}
    </div>,
    document.body,
  );
}

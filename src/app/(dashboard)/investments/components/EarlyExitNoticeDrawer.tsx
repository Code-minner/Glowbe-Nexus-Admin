"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  EARLY_EXIT_STATUS_STYLES,
  type EarlyExitNotice,
} from "./investments-data";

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

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="9" cy="9" r="7" stroke="#2A446B" strokeWidth="1.2" />
      <path d="M9 8v4" stroke="#2A446B" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="9" cy="6" r="0.8" fill="#2A446B" />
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

export default function EarlyExitNoticeDrawer({
  item,
  onClose,
}: {
  item: EarlyExitNotice;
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
        aria-label="Close notice drawer"
        className="absolute inset-0 bg-[#121D2D]/55"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="early-exit-notice-title"
        className="relative z-[1] flex h-full w-full max-w-[520px] flex-col gap-5 overflow-y-auto bg-white p-6 shadow-[0px_24px_32px_-4px_rgba(16,25,40,0.08),0px_8px_8px_-4px_rgba(16,25,40,0.03)] sm:my-3 sm:mr-3 sm:h-[calc(100%-24px)] sm:rounded-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2
                id="early-exit-notice-title"
                className="font-dm text-[18px] font-semibold tracking-[-0.36px] text-black"
              >
                Notice {item.investmentId}
              </h2>
              <span
                className={`inline-flex h-6 items-center rounded-full px-3 text-[14px] ${EARLY_EXIT_STATUS_STYLES[item.status]}`}
              >
                {item.statusLabel}
              </span>
            </div>
            <p className="mt-1 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
              {item.planName} · {item.currency} · {item.userName}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-[#F9F9F9]"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#F9F9F9] px-4 py-4">
          <div>
            <p className="font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
              Principal to release
            </p>
            <p className="mt-1 font-dm text-[16px] font-semibold tracking-[-0.32px] text-black">
              {item.principal}
            </p>
          </div>
          <div className="border-l border-[#E7E7E7] pl-3">
            <p className="font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
              Growth forfeited
            </p>
            <p className="mt-1 font-dm text-[16px] font-semibold tracking-[-0.32px] text-[#D42620]">
              {item.growthForfeited}
            </p>
          </div>
          <div className="border-l border-[#E7E7E7] pl-3">
            <p className="font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">Releases in</p>
            <p className="mt-1 font-dm text-[16px] font-semibold tracking-[-0.32px] text-black">
              {item.releasesIn}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <DetailRow label="Investment started" value={item.investmentStarted} />
          <DetailRow label="Tenure" value={item.tenureDetail} />
          <DetailRow label="Value at notice" value={item.valueAtNotice} />
          <DetailRow label="Notice given" value={item.noticeGivenAt} />
          <DetailRow label="Release date" value={item.releaseDateAt} />
          <DetailRow label="Acknowledged" value={item.acknowledged} />
        </div>

        <div className="flex flex-col gap-3">
          <p className="font-dm text-[14px] font-semibold tracking-[-0.28px] text-black">Timeline</p>
          <div className="flex flex-col">
            {item.timeline.map((event, index) => {
              const isLast = index === item.timeline.length - 1;
              const done = event.state === "done";
              return (
                <div key={`${event.label}-${event.detail}`} className="flex gap-3">
                  <div className="flex w-2.5 shrink-0 flex-col items-center">
                    <span
                      className={`mt-1 size-2.5 shrink-0 rounded-full ${
                        done ? "bg-[#F79009]" : "border-[1.5px] border-[#D0D5DD] bg-white"
                      }`}
                    />
                    {!isLast ? (
                      <span className="mt-1 w-0.5 flex-1 min-h-[28px] bg-[#E7E7E7]" />
                    ) : null}
                  </div>
                  <div className={isLast ? "" : "pb-5"}>
                    <p className="font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                      {event.label}
                    </p>
                    <p className="mt-0.5 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                      {event.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-[10px] border border-[#E7E7E7] bg-[#F5F7FA] px-3.5 py-3">
          <span className="mt-0.5 shrink-0">
            <InfoIcon />
          </span>
          <p className="font-dm text-[13px] leading-5 tracking-[-0.26px] text-[#344054]">
            {item.infoNote}
          </p>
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
            Download statement
          </button>
        </div>
      </aside>
    </div>,
    document.body,
  );
}

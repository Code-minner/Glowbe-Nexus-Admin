"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  PLAN_RISK_OPTIONS,
  PLAN_TENURE_OPTIONS,
  type InvestmentPlan,
  type PlanRisk,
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

function TickCircleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="5.5" stroke="#2A446B" strokeWidth="1.2" />
      <path
        d="m4.5 7.1 1.7 1.7 3.3-3.4"
        stroke="#2A446B"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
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

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
      {children}
    </p>
  );
}

function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function compoundValue(principal: number, ratePct: number, years: number) {
  return principal * Math.pow(1 + ratePct / 100, years);
}

export default function EditPlanDrawer({
  plan,
  enabled,
  onClose,
  onSave,
}: {
  plan: InvestmentPlan;
  enabled: boolean;
  onClose: () => void;
  onSave: (next: { enabled: boolean }) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState(plan.name);
  const [risk, setRisk] = useState<PlanRisk>(plan.riskCategory);
  const [targetMin, setTargetMin] = useState(String(plan.targetMin));
  const [targetMax, setTargetMax] = useState(String(plan.targetMax));
  const [contractRate, setContractRate] = useState(String(plan.contractRate));
  const [tenures, setTenures] = useState<number[]>(plan.tenureYears);
  const [minUsd, setMinUsd] = useState(plan.minimumUsd);
  const [minNgn, setMinNgn] = useState(plan.minimumNgn);
  const [noticeDays, setNoticeDays] = useState(String(plan.noticeDays));
  const [active, setActive] = useState(enabled);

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

  const rateNum = Number(contractRate) || 0;

  const preview = useMemo(() => {
    const years = PLAN_TENURE_OPTIONS.map((t) => t.years).filter((y) =>
      tenures.includes(y),
    );
    const list = years.length > 0 ? years : [1, 2, 3, 4, 5];
    return list.map((y) => ({
      years: y,
      value: formatUsd(compoundValue(10000, rateNum, y)),
    }));
  }, [rateNum, tenures]);

  function toggleTenure(years: number) {
    setTenures((prev) =>
      prev.includes(years) ? prev.filter((y) => y !== years) : [...prev, years].sort(),
    );
  }

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[120] flex justify-end">
      <button
        type="button"
        aria-label="Close edit plan drawer"
        className="absolute inset-0 bg-[#121D2D]/55"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-plan-title"
        className="relative z-10 flex h-full w-full max-w-[560px] flex-col overflow-hidden bg-white shadow-[0px_24px_32px_-4px_rgba(16,25,40,0.08),0px_8px_8px_-4px_rgba(16,25,40,0.03)] sm:my-3 sm:mr-3 sm:h-[calc(100%-24px)] sm:rounded-2xl"
      >
        <div className="flex items-start gap-3 px-6 pt-6">
          <div className="min-w-0 flex-1">
            <h2
              id="edit-plan-title"
              className="font-dm text-[20px] font-semibold leading-7 tracking-[-0.4px] text-black"
            >
              Edit {plan.name}
            </h2>
            <p className="mt-1 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
              Changes apply to new investments only.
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
            <FieldLabel>Plan name</FieldLabel>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 w-full rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
            />
          </label>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="relative flex flex-col gap-2">
              <FieldLabel>Risk category</FieldLabel>
              <div className="relative">
                <select
                  value={risk}
                  onChange={(e) => setRisk(e.target.value as PlanRisk)}
                  className="h-11 w-full appearance-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 pr-10 font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
                >
                  {PLAN_RISK_OPTIONS.map((option) => (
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

            <div className="flex flex-col gap-2">
              <FieldLabel>Compounding</FieldLabel>
              <div className="flex h-11 items-center rounded-[10px] border border-[#E7E7E7] bg-[#F9F9F9] px-3.5 font-dm text-[16px] tracking-[-0.32px] text-[#6C6C6C]">
                Annual
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="flex flex-col gap-2">
              <FieldLabel>Target min (display)</FieldLabel>
              <div className="flex h-11 items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 focus-within:border-[#2A446B]">
                <input
                  value={targetMin}
                  onChange={(e) => setTargetMin(e.target.value.replace(/[^\d.]/g, ""))}
                  className="min-w-0 flex-1 bg-transparent font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none"
                />
                <span className="shrink-0 font-dm text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
                  %
                </span>
              </div>
            </label>
            <label className="flex flex-col gap-2">
              <FieldLabel>Target max (display)</FieldLabel>
              <div className="flex h-11 items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 focus-within:border-[#2A446B]">
                <input
                  value={targetMax}
                  onChange={(e) => setTargetMax(e.target.value.replace(/[^\d.]/g, ""))}
                  className="min-w-0 flex-1 bg-transparent font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none"
                />
                <span className="shrink-0 font-dm text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
                  %
                </span>
              </div>
            </label>
            <label className="flex flex-col gap-2">
              <FieldLabel>Contract rate</FieldLabel>
              <div className="flex h-11 items-center gap-2 rounded-[10px] border-[1.5px] border-[#2A446B] bg-white px-3.5">
                <input
                  value={contractRate}
                  onChange={(e) => setContractRate(e.target.value.replace(/[^\d.]/g, ""))}
                  className="min-w-0 flex-1 bg-transparent font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none"
                />
                <span className="shrink-0 font-dm text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
                  % p.a.
                </span>
              </div>
            </label>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel>Tenures offered</FieldLabel>
            <div className="flex flex-wrap gap-2">
              {PLAN_TENURE_OPTIONS.map((option) => {
                const selected = tenures.includes(option.years);
                return (
                  <button
                    key={option.years}
                    type="button"
                    onClick={() => toggleTenure(option.years)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 font-dm text-[14px] font-medium tracking-[-0.28px] ${
                      selected
                        ? "border-[#2A446B] bg-[#EAECF0] text-[#2A446B]"
                        : "border-[#E7E7E7] bg-white text-[#6C6C6C]"
                    }`}
                  >
                    {selected ? <TickCircleIcon /> : null}
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="flex flex-col gap-2">
              <FieldLabel>Minimum (USD)</FieldLabel>
              <div className="flex h-11 items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 focus-within:border-[#2A446B]">
                <span className="shrink-0 font-dm text-[16px] tracking-[-0.32px] text-[#6C6C6C]">
                  $
                </span>
                <input
                  value={minUsd}
                  onChange={(e) => setMinUsd(e.target.value)}
                  className="min-w-0 flex-1 bg-transparent font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none"
                />
              </div>
              <p className="font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                Fixed, not converted
              </p>
            </label>
            <label className="flex flex-col gap-2">
              <FieldLabel>Minimum (NGN)</FieldLabel>
              <div className="flex h-11 items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 focus-within:border-[#2A446B]">
                <span className="shrink-0 font-dm text-[16px] tracking-[-0.32px] text-[#6C6C6C]">
                  ₦
                </span>
                <input
                  value={minNgn}
                  onChange={(e) => setMinNgn(e.target.value)}
                  className="min-w-0 flex-1 bg-transparent font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none"
                />
              </div>
              <p className="font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                Fixed, not converted
              </p>
            </label>
            <label className="flex flex-col gap-2">
              <FieldLabel>Notice period</FieldLabel>
              <div className="flex h-11 items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 focus-within:border-[#2A446B]">
                <input
                  value={noticeDays}
                  onChange={(e) => setNoticeDays(e.target.value.replace(/\D/g, ""))}
                  className="min-w-0 flex-1 bg-transparent font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none"
                />
                <span className="shrink-0 font-dm text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
                  days
                </span>
              </div>
            </label>
          </div>

          <div className="flex items-center gap-3 rounded-[10px] border border-[#E7E7E7] px-3.5 py-3">
            <div className="min-w-0 flex-1">
              <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-black">
                Active
              </p>
              <p className="mt-0.5 font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                Inactive plans are hidden from new investors. Existing investments continue.
              </p>
            </div>
            <Toggle on={active} onChange={setActive} />
          </div>

          <div className="rounded-xl bg-[#F9F9F9] p-4">
            <p className="font-dm text-[12px] font-medium tracking-[-0.24px] text-[#505050]">
              Check: $10,000 at {rateNum || 0}% p.a.
            </p>
            <div className="mt-2 grid grid-cols-5 gap-2">
              {preview.map((row) => (
                <div key={row.years} className="min-w-0">
                  <p className="font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                    {row.years}y
                  </p>
                  <p className="mt-0.5 truncate font-dm text-[12px] font-medium tracking-[-0.24px] text-black">
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto flex gap-3 px-6 pb-6">
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 flex-1 items-center justify-center rounded-lg border-[1.5px] border-[#E7E7E7] bg-white font-dm text-[16px] font-medium tracking-[-0.32px] text-black hover:bg-[#F9F9F9]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onSave({ enabled: active });
              onClose();
            }}
            className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#2A446B] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#243A5C]"
          >
            Save changes
          </button>
        </div>
      </aside>
    </div>,
    document.body,
  );
}

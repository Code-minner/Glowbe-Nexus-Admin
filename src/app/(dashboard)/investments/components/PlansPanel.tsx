"use client";

import { useState } from "react";
import DeactivatePlanModal from "./DeactivatePlanModal";
import EditPlanDrawer from "./EditPlanDrawer";
import { INVESTMENT_PLANS, type InvestmentPlan } from "./investments-data";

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

function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M9 15s4.5-2.25 4.5-6V4.125L9 2.25 4.5 4.125V9c0 3.75 4.5 6 4.5 6Z"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M3.75 14.25V9M9 14.25V3.75M14.25 14.25V7.5"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M3 12.75 7.5 8.25l3 3L15 6.75"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.25 6.75H15v3.75"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="6.5" stroke="#2A446B" strokeWidth="1.2" />
      <path d="M8 7v3.5" stroke="#2A446B" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="8" cy="5.25" r="0.75" fill="#2A446B" />
    </svg>
  );
}

function PlanIcon({ type }: { type: InvestmentPlan["icon"] }) {
  if (type === "chart") return <ChartIcon />;
  if (type === "trend") return <TrendIcon />;
  return <ShieldIcon />;
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">{label}</span>
      <span className="text-right font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
        {value}
      </span>
    </div>
  );
}

function PlanCard({
  plan,
  enabled,
  onToggle,
  onEdit,
}: {
  plan: InvestmentPlan;
  enabled: boolean;
  onToggle: (next: boolean) => void;
  onEdit: () => void;
}) {
  return (
    <article className="flex flex-col gap-5 rounded-xl border border-[#E7E7E7] bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="inline-flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-[#F2F4F7]">
            <PlanIcon type={plan.icon} />
          </span>
          <div className="min-w-0">
            <h3 className="font-dm text-[16px] font-semibold tracking-[-0.32px] text-black">
              {plan.name}
            </h3>
            <p className="mt-0.5 font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">
              {plan.risk}
            </p>
          </div>
        </div>
        <Toggle on={enabled} onChange={onToggle} />
      </div>

      <div className="flex items-end gap-2">
        <span className="font-dm text-[32px] font-semibold leading-none tracking-[-0.64px] text-black">
          {plan.rate}
        </span>
        <span className="pb-1 font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">
          contract rate p.a.
        </span>
      </div>

      <div className="flex flex-col gap-3.5">
        <DetailRow label="Target range (display)" value={plan.targetRange} />
        <DetailRow label="Compounding" value={plan.compounding} />
        <DetailRow label="Minimum" value={plan.minimum} />
        <DetailRow label="Notice period" value={plan.noticePeriod} />
        <DetailRow label="AUM" value={plan.aum} />
        <DetailRow label="Investments" value={plan.activeCount} />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {plan.tenures.map((t, index) => (
          <span
            key={t}
            className={`inline-flex h-[26px] min-w-[29px] items-center justify-center rounded-full px-2 font-dm text-[13px] tracking-[-0.26px] ${
              index === 0
                ? "bg-[#EAECF0] font-semibold text-[#2A446B]"
                : "bg-[#F9F9F9] font-medium text-[#6C6C6C]"
            }`}
          >
            {t}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={onEdit}
        className="mt-auto inline-flex h-9 w-full items-center justify-center rounded-lg border border-[#E7E7E7] bg-white font-dm text-[14px] font-medium tracking-[-0.28px] text-black hover:bg-[#F9F9F9]"
      >
        Edit plan
      </button>
    </article>
  );
}

export default function PlansPanel() {
  const [enabledMap, setEnabledMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(INVESTMENT_PLANS.map((p) => [p.id, p.enabled])),
  );
  const [editingPlan, setEditingPlan] = useState<InvestmentPlan | null>(null);
  const [deactivatingPlan, setDeactivatingPlan] = useState<InvestmentPlan | null>(null);

  function handleToggle(plan: InvestmentPlan, next: boolean) {
    if (!next) {
      setDeactivatingPlan(plan);
      return;
    }
    setEnabledMap((prev) => ({ ...prev, [plan.id]: true }));
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {INVESTMENT_PLANS.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            enabled={enabledMap[plan.id] ?? plan.enabled}
            onToggle={(next) => handleToggle(plan, next)}
            onEdit={() => setEditingPlan(plan)}
          />
        ))}
      </div>

      <div className="flex items-start gap-2.5 rounded-[10px] border border-[#E7E7E7] bg-[#F5F7FA] px-4 py-3">
        <span className="mt-0.5 shrink-0">
          <InfoIcon />
        </span>
        <p className="font-dm text-[13px] leading-5 tracking-[-0.26px] text-[#344054]">
          Rate and minimum changes apply to new investments only. Existing investments keep the
          contract rate they started with. Every change is recorded in the activity log.
        </p>
      </div>

      {editingPlan ? (
        <EditPlanDrawer
          plan={editingPlan}
          enabled={enabledMap[editingPlan.id] ?? editingPlan.enabled}
          onClose={() => setEditingPlan(null)}
          onSave={({ enabled }) => {
            if (!enabled && (enabledMap[editingPlan.id] ?? editingPlan.enabled)) {
              setEditingPlan(null);
              setDeactivatingPlan(editingPlan);
              return;
            }
            setEnabledMap((prev) => ({ ...prev, [editingPlan.id]: enabled }));
          }}
        />
      ) : null}

      {deactivatingPlan ? (
        <DeactivatePlanModal
          plan={deactivatingPlan}
          onClose={() => setDeactivatingPlan(null)}
          onConfirm={() => {
            setEnabledMap((prev) => ({ ...prev, [deactivatingPlan.id]: false }));
            setDeactivatingPlan(null);
          }}
        />
      ) : null}
    </div>
  );
}

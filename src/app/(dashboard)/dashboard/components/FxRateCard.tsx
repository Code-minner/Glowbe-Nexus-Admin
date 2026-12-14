import Link from "next/link";
import { AttentionMoneyChangeIcon } from "./attention-icons";

/** Iconsax Linear: tick-circle */
function TickCircleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m7.75 12 2.83 2.83 5.67-5.66"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FxRateCard() {
  return (
    <section className="rounded-2xl border border-[#EAECF0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <div className="flex items-center gap-2.5 text-[#23406A]">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2F4F7]">
          <AttentionMoneyChangeIcon />
        </span>
        <h2 className="text-[16px] font-semibold text-[#101828]">FX rate</h2>
      </div>

      <p className="mt-4 text-[24px] font-semibold tracking-tight text-[#101828]">
        1 USD = ₦1,452.30
      </p>

      <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF3] px-2.5 py-1 text-[12px] font-semibold text-[#027A48]">
        <TickCircleIcon />
        Live feed healthy
      </span>

      <p className="mt-3 text-[12px] leading-5 text-[#667085]">
        exchangerate.host · updated 09:00 WAT · spread 0%
      </p>

      <div className="mt-5">
        <Link href="/settings" className="text-[13px] font-semibold text-[#23406A] hover:underline">
          Manage FX settings
        </Link>
      </div>
    </section>
  );
}

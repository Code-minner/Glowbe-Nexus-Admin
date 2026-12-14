"use client";

import AccountMenu from "./AccountMenu";
import HeaderSearch from "./HeaderSearch";
import NotificationsPanel from "./NotificationsPanel";

export default function AdminHeader({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-2 px-4 pt-4 sm:gap-4 sm:px-6 sm:pt-5 lg:px-8">
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          className="shrink-0 rounded-lg p-2 text-[#101828] hover:bg-[#F2F4F7] lg:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        <HeaderSearch />
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <span className="hidden items-center gap-1.5 rounded-full bg-[#ECFDF3] px-3 py-1.5 text-[12px] font-semibold text-[#027A48] sm:inline-flex">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#12B76A]" aria-hidden />
          Super Admin
        </span>
        <NotificationsPanel />
        <AccountMenu />
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import AnnouncementsPanel from "./AnnouncementsPanel";
import TicketsPanel from "./TicketsPanel";

type PageTab = "tickets" | "announcements";

const TABS = [
  { key: "tickets" as const, label: "Tickets" },
  { key: "announcements" as const, label: "Announcements" },
];

const SUBTITLES: Record<PageTab, string> = {
  tickets: "Reply to users, set priority and assign tickets.",
  announcements: "Broadcast product and ops updates to selected audiences.",
};

export default function SupportHome() {
  const [tab, setTab] = useState<PageTab>("tickets");

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-dm text-[24px] font-semibold tracking-[-0.48px] text-black">
            Support
          </h1>
          <p className="mt-1 max-w-[640px] font-dm text-[16px] leading-6 tracking-[-0.32px] text-[#6C6C6C]">
            {SUBTITLES[tab]}
          </p>
        </div>

        {tab === "announcements" ? (
          <button
            type="button"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#1E304C] px-3.5 text-[14px] font-medium tracking-[-0.28px] text-white hover:bg-[#162338]"
          >
            <span className="text-[18px] leading-none">+</span>
            New announcement
          </button>
        ) : null}
      </div>

      <div className="border-b border-[#E7E7E7]">
        <div className="flex items-center gap-7">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`relative px-0.5 pb-3 text-[16px] tracking-[-0.32px] transition ${
                item.key === tab
                  ? "font-semibold text-[#2A446B]"
                  : "font-medium text-[#6C6C6C] hover:text-[#242424]"
              }`}
            >
              {item.label}
              {item.key === tab ? (
                <span className="absolute inset-x-0 -bottom-px h-0.5 bg-[#2A446B]" />
              ) : null}
            </button>
          ))}
        </div>
      </div>

      {tab === "tickets" ? <TicketsPanel /> : <AnnouncementsPanel />}
    </div>
  );
}

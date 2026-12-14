"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { BellIcon } from "@/components/icons";
import {
  AttentionCrownIcon,
  AttentionMessagesIcon,
  AttentionMoneyChangeIcon,
  AttentionMoneySendIcon,
  AttentionShieldIcon,
} from "@/app/(dashboard)/dashboard/components/attention-icons";
import { panel } from "./ui";

type NotifIcon = "money-send" | "money-change" | "shield" | "crown" | "messages";

type AdminNotification = {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  icon: NotifIcon;
};

const NOTIFICATIONS: AdminNotification[] = [
  {
    id: "1",
    title: "3 withdrawals waiting over 18 hours",
    body: "Oldest: WDR-55K90T2A · $1,500.00",
    time: "2m ago",
    unread: true,
    icon: "money-send",
  },
  {
    id: "2",
    title: "FX feed failed",
    body: "Using last good rate from 06:00 WAT",
    time: "3h ago",
    unread: true,
    icon: "money-change",
  },
  {
    id: "3",
    title: "Dojah responding slowly",
    body: "3 checks pending more than 2 hours",
    time: "3h ago",
    unread: true,
    icon: "shield",
  },
  {
    id: "4",
    title: "New private application",
    body: "Rahul Patel · $50 paid",
    time: "5h ago",
    unread: false,
    icon: "crown",
  },
  {
    id: "5",
    title: "Ticket assigned to you",
    body: "TCK-10501 · Withdrawal still under review",
    time: "Yesterday",
    unread: false,
    icon: "messages",
  },
];

const ICONS: Record<NotifIcon, ComponentType<{ className?: string }>> = {
  "money-send": AttentionMoneySendIcon,
  "money-change": AttentionMoneyChangeIcon,
  shield: AttentionShieldIcon,
  crown: AttentionCrownIcon,
  messages: AttentionMessagesIcon,
};

const ICON_WELL: Record<NotifIcon, string> = {
  "money-send": "bg-[#FFFAEB] text-[#B54708]",
  "money-change": "bg-[#FEF3F2] text-[#B42318]",
  shield: "bg-[#FFFAEB] text-[#B54708]",
  crown: "bg-[#F2F4F7] text-[#17253B]",
  messages: "bg-[#F2F4F7] text-[#17253B]",
};

export default function NotificationsPanel() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(NOTIFICATIONS);
  const rootRef = useRef<HTMLDivElement>(null);
  const unread = items.filter((n) => n.unread).length;

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function markAllRead() {
    setItems((list) => list.map((n) => ({ ...n, unread: false })));
  }

  function markOne(id: string) {
    setItems((list) => list.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-label="Notifications"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F4F7] text-[#101828] hover:bg-[#E4E7EC]"
      >
        <BellIcon size={20} className="text-[#101828]" />
        {unread > 0 ? (
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#F04438] ring-2 ring-white" />
        ) : null}
      </button>

      {open ? (
        <div className={`absolute right-0 z-50 mt-3 w-[min(100vw-2rem,400px)] ${panel}`}>
          <div className="flex items-center justify-between gap-3 border-b border-[#EAECF0] px-5 py-4">
            <h2 className="text-[16px] font-semibold text-[#101828]">Notifications</h2>
            <button
              type="button"
              onClick={markAllRead}
              disabled={unread === 0}
              className="shrink-0 text-[13px] font-medium text-[#23406A] hover:underline disabled:text-[#98A2B3] disabled:no-underline"
            >
              Mark all as read
            </button>
          </div>

          <ul className="max-h-[440px] overflow-y-auto">
            {items.map((n) => {
              const Icon = ICONS[n.icon];
              return (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => markOne(n.id)}
                    className={`flex w-full gap-3 border-b border-[#EAECF0] px-4 py-3.5 text-left transition-colors last:border-b-0 hover:bg-[#F9FAFB] ${
                      n.unread ? "bg-[#F5F7F9]" : "bg-white"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${ICON_WELL[n.icon]}`}
                    >
                      <Icon />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-3">
                        <span className="text-[14px] font-semibold leading-5 text-[#17253B]">
                          {n.title}
                        </span>
                        <span className="shrink-0 pt-0.5 text-[12px] text-[#98A2B3]">{n.time}</span>
                      </span>
                      <span className="mt-1 block text-[13px] leading-5 text-[#667085]">{n.body}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-[#EAECF0] px-5 py-3.5 text-center">
            <Link
              href="/settings"
              onClick={() => setOpen(false)}
              className="text-[14px] font-medium text-[#23406A] hover:underline"
            >
              Notification settings
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

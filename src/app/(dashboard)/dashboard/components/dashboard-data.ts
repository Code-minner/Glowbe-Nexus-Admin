import type { KpiIconName } from "./kpi-icons";

export type KpiCard = {
  label: string;
  value: string;
  icon: KpiIconName;
  /** Leading green fragment, e.g. "+6.4%" or "+412 new in 30 days" */
  trend: string;
  /** Optional muted suffix after trend, e.g. "vs last 30 days" */
  trendNote?: string;
};

export const KPIS: KpiCard[] = [
  { label: "Total users", value: "12,480", icon: "people-group", trend: "+412 new in 30 days" },
  { label: "New sign-ups", value: "318 · 7d", icon: "user", trend: "1,146 · 30d" },
  { label: "AUM (USD)", value: "$4,821,930", icon: "strongbox", trend: "+6.4%", trendNote: "vs last 30 days" },
  { label: "AUM (NGN)", value: "₦1.94B", icon: "strongbox", trend: "+4.1%", trendNote: "vs last 30 days" },
  { label: "Deposits", value: "$612,400", icon: "money-receive", trend: "₦318.2M in 30 days" },
  { label: "Withdrawals paid", value: "$188,950", icon: "money-send", trend: "₦96.4M in 30 days" },
  { label: "Product revenue", value: "$41,860", icon: "receipt", trend: "+9.8%", trendNote: "courses & mentorship" },
  { label: "Active enrollments", value: "1,284", icon: "book", trend: "+57", trendNote: "in 30 days" },
];

export type AttentionTone = "warning" | "danger" | "neutral";

export type AttentionItem = {
  id: string;
  count: number;
  label: string;
  detail: string;
  href: string;
  tone: AttentionTone;
  icon: "money-send" | "shield" | "timer" | "crown" | "messages";
};

export const ATTENTION: AttentionItem[] = [
  {
    id: "w",
    count: 23,
    label: "Pending withdrawals",
    detail: "$96,410 · oldest waiting 19h",
    href: "/payments",
    tone: "warning",
    icon: "money-send",
  },
  {
    id: "k",
    count: 7,
    label: "KYC needing manual review",
    detail: "Provider failed or flagged",
    href: "/users",
    tone: "danger",
    icon: "shield",
  },
  {
    id: "e",
    count: 4,
    label: "Early-exit releases this week",
    detail: "$64,000 principal due",
    href: "/investments",
    tone: "neutral",
    icon: "timer",
  },
  {
    id: "p",
    count: 3,
    label: "New private applications",
    detail: "$50 consultation paid",
    href: "/investments",
    tone: "neutral",
    icon: "crown",
  },
  {
    id: "s",
    count: 18,
    label: "Open support tickets",
    detail: "5 high priority",
    href: "/support",
    tone: "warning",
    icon: "messages",
  },
];

/** Weekly USD series for the deposits vs withdrawals chart (values in thousands). */
export const DEPOSIT_SERIES = [
  { label: "Sep 8", deposits: 118, withdrawals: 62, showLabel: true },
  { label: "Sep 15", deposits: 132, withdrawals: 58, showLabel: false },
  { label: "Sep 22", deposits: 125, withdrawals: 71, showLabel: false },
  { label: "Sep 29", deposits: 141, withdrawals: 66, showLabel: true },
  { label: "Oct 6", deposits: 148, withdrawals: 74, showLabel: false },
  { label: "Oct 13", deposits: 139, withdrawals: 69, showLabel: false },
  { label: "Oct 20", deposits: 156, withdrawals: 78, showLabel: true },
  { label: "Oct 27", deposits: 162, withdrawals: 72, showLabel: false },
  { label: "Nov 3", deposits: 171, withdrawals: 81, showLabel: false },
  { label: "Nov 10", deposits: 168, withdrawals: 76, showLabel: true },
  { label: "Nov 17", deposits: 179, withdrawals: 84, showLabel: false },
  { label: "Nov 24", deposits: 185, withdrawals: 79, showLabel: false },
  { label: "Dec 1", deposits: 188, withdrawals: 88, showLabel: false },
  { label: "Dec 8", deposits: 192, withdrawals: 82, showLabel: false },
] as const;

export const DEPOSIT_CHART_MAX = 200;

export const PORTFOLIOS = [
  {
    name: "Balanced Growth",
    metaPct: 22,
    aumPct: 48,
    investments: "1,904 investments",
    amount: "$2,314,526",
    color: "#2B4066",
  },
  {
    name: "Aggressive Growth",
    metaPct: 27,
    aumPct: 31,
    investments: "1,122 investments",
    amount: "$1,494,798",
    color: "#7B8AA3",
  },
  {
    name: "Conservative Growth",
    metaPct: 19,
    aumPct: 21,
    investments: "1,317 investments",
    amount: "$1,012,606",
    color: "#AAB4C8",
  },
];

export const ACTIVITY = [
  {
    id: "1",
    who: "Amaka O.",
    action: "approved withdrawal WDR-55K90T2A",
    when: "Today, 09:42",
  },
  {
    id: "2",
    who: "Tolu B.",
    action: "updated access URL · Market Mastery 6m",
    when: "Today, 09:15",
  },
  {
    id: "3",
    who: "Chidi E.",
    action: "overrode KYC for KYC-77310",
    when: "Today, 08:51",
  },
  {
    id: "4",
    who: "Amaka O.",
    action: "replied to TCK-10482",
    when: "Today, 08:30",
  },
];

export const RANGES = ["7 days", "30 days", "90 days", "12 months"] as const;

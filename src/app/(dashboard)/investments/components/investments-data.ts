export type PlanRisk = "Lower" | "Moderate" | "Higher";

export type InvestmentPlan = {
  id: string;
  name: string;
  risk: string;
  riskCategory: PlanRisk;
  icon: "shield" | "chart" | "trend";
  rate: string;
  contractRate: number;
  targetMin: number;
  targetMax: number;
  targetRange: string;
  compounding: string;
  minimum: string;
  minimumUsd: string;
  minimumNgn: string;
  noticePeriod: string;
  noticeDays: number;
  aum: string;
  activeCount: string;
  tenures: string[];
  tenureYears: number[];
  enabled: boolean;
};

export const PLAN_RISK_OPTIONS: PlanRisk[] = ["Lower", "Moderate", "Higher"];

export const PLAN_TENURE_OPTIONS = [
  { years: 1, label: "1 year" },
  { years: 2, label: "2 years" },
  { years: 3, label: "3 years" },
  { years: 4, label: "4 years" },
  { years: 5, label: "5 years" },
] as const;

export type EarlyExitStatus = "Pending release" | "Released" | "Cancelled";

export type EarlyExitTimelineItem = {
  label: string;
  detail: string;
  state: "done" | "upcoming";
};

export type EarlyExitNotice = {
  id: string;
  investmentId: string;
  planLabel: string;
  planName: string;
  currency: "USD" | "NGN";
  userName: string;
  initials: string;
  avatarColor: string;
  principal: string;
  growthForfeited: string;
  releasesIn: string;
  investmentStarted: string;
  tenureDetail: string;
  valueAtNotice: string;
  noticeGivenAt: string;
  releaseDateAt: string;
  acknowledged: string;
  noticeDate: string;
  releaseDate: string;
  releaseHint: string;
  status: EarlyExitStatus;
  statusLabel: string;
  timeline: EarlyExitTimelineItem[];
  infoNote: string;
};

export const INVESTMENT_PLANS: InvestmentPlan[] = [
  {
    id: "conservative",
    name: "Conservative Growth",
    risk: "Risk: Lower",
    riskCategory: "Lower",
    icon: "shield",
    rate: "19%",
    contractRate: 19,
    targetMin: 18,
    targetMax: 20,
    targetRange: "18–20% p.a.",
    compounding: "Annual",
    minimum: "$500 · ₦750,000",
    minimumUsd: "500.00",
    minimumNgn: "750,000.00",
    noticePeriod: "90 days",
    noticeDays: 90,
    aum: "$1,012,606 · ₦412M",
    activeCount: "1,317 active",
    tenures: ["1y", "2y", "3y", "4y", "5y"],
    tenureYears: [1, 2, 3, 4, 5],
    enabled: true,
  },
  {
    id: "balanced",
    name: "Balanced Growth",
    risk: "Risk: Moderate",
    riskCategory: "Moderate",
    icon: "chart",
    rate: "22%",
    contractRate: 22,
    targetMin: 20,
    targetMax: 24,
    targetRange: "20–24% p.a.",
    compounding: "Annual",
    minimum: "$500 · ₦750,000",
    minimumUsd: "500.00",
    minimumNgn: "750,000.00",
    noticePeriod: "90 days",
    noticeDays: 90,
    aum: "$2,314,526 · ₦980M",
    activeCount: "1,904 active",
    tenures: ["1y", "2y", "3y", "4y", "5y"],
    tenureYears: [1, 2, 3, 4, 5],
    enabled: true,
  },
  {
    id: "aggressive",
    name: "Aggressive Growth",
    risk: "Risk: Higher",
    riskCategory: "Higher",
    icon: "trend",
    rate: "27%",
    contractRate: 27,
    targetMin: 24,
    targetMax: 30,
    targetRange: "24–30% p.a.",
    compounding: "Annual",
    minimum: "$500 · ₦750,000",
    minimumUsd: "500.00",
    minimumNgn: "750,000.00",
    noticePeriod: "90 days",
    noticeDays: 90,
    aum: "$1,494,798 · ₦548M",
    activeCount: "1,122 active",
    tenures: ["1y", "2y", "3y", "4y", "5y"],
    tenureYears: [1, 2, 3, 4, 5],
    enabled: true,
  },
];

export const EARLY_EXIT_KPIS = [
  {
    label: "Pending notices",
    value: "31",
    trend: "6 cancelled this month",
    icon: "timer" as const,
  },
  {
    label: "Due in next 7 days",
    value: "$64,000",
    trend: "₦9,500,000 principal",
    icon: "money-receive" as const,
  },
  {
    label: "Growth forfeited",
    value: "$48,210.44",
    trend: "₦6,112,930 pending notices",
    icon: "chart-2" as const,
  },
  {
    label: "Next release run",
    value: "02 Dec, 00:05",
    trend: "automatic",
    icon: "calendar" as const,
  },
];

export const EARLY_EXIT_TABS = [
  { key: "Pending release" as const, label: "Pending release", count: "31", noun: "pending" },
  { key: "Released" as const, label: "Released", count: "214", noun: "released" },
  { key: "Cancelled" as const, label: "Cancelled", count: "58", noun: "cancelled" },
];

export const EARLY_EXIT_STATUS_STYLES: Record<EarlyExitStatus, string> = {
  "Pending release": "bg-[#FFFBE7] text-[#E8C309]",
  Released: "bg-[#E7F5EC] text-[#0E8938]",
  Cancelled: "bg-[#F9F9F9] text-[#6C6C6C]",
};

const EARLY_EXIT_INFO =
  "If the automatic release fails, it appears here with a Retry release button and the team is alerted.";

export const EARLY_EXIT_NOTICES: EarlyExitNotice[] = [
  {
    id: "e1",
    investmentId: "INV-19932",
    planLabel: "Balanced · 3 yrs",
    planName: "Balanced Growth",
    currency: "USD",
    userName: "Daniel Mensah",
    initials: "DM",
    avatarColor: "#1E304C",
    principal: "$10,000.00",
    growthForfeited: "−$3,412.80",
    releasesIn: "2 days",
    investmentStarted: "04 Sep 2025",
    tenureDetail: "3 years · matures 04 Sep 2028",
    valueAtNotice: "$13,412.80",
    noticeGivenAt: "04 Sep 2026, 10:14 WAT",
    releaseDateAt: "03 Dec 2026, 00:05 WAT",
    acknowledged: "Checkbox + typed EXIT",
    noticeDate: "04 Sep 2026",
    releaseDate: "03 Dec 2026",
    releaseHint: "in 2 days",
    status: "Pending release",
    statusLabel: "Notice given",
    timeline: [
      { label: "Notice submitted · growth paused", detail: "04 Sep 2026", state: "done" },
      { label: "User can cancel until release", detail: "Any time before 03 Dec", state: "done" },
      { label: "Principal released to USD wallet", detail: "03 Dec 2026, 00:05", state: "upcoming" },
    ],
    infoNote: EARLY_EXIT_INFO,
  },
  {
    id: "e2",
    investmentId: "INV-20117",
    planLabel: "Aggressive · 5 yrs",
    planName: "Aggressive Growth",
    currency: "USD",
    userName: "Sofia Martins",
    initials: "SM",
    avatarColor: "#0B6B2B",
    principal: "$25,000.00",
    growthForfeited: "−$11,840.00",
    releasesIn: "10 days",
    investmentStarted: "12 Sep 2021",
    tenureDetail: "5 years · matures 12 Sep 2026",
    valueAtNotice: "$36,840.00",
    noticeGivenAt: "12 Sep 2026, 09:40 WAT",
    releaseDateAt: "11 Dec 2026, 00:05 WAT",
    acknowledged: "Checkbox + typed EXIT",
    noticeDate: "12 Sep 2026",
    releaseDate: "11 Dec 2026",
    releaseHint: "in 10 days",
    status: "Pending release",
    statusLabel: "Notice given",
    timeline: [
      { label: "Notice submitted · growth paused", detail: "12 Sep 2026", state: "done" },
      { label: "User can cancel until release", detail: "Any time before 11 Dec", state: "done" },
      { label: "Principal released to USD wallet", detail: "11 Dec 2026, 00:05", state: "upcoming" },
    ],
    infoNote: EARLY_EXIT_INFO,
  },
  {
    id: "e3",
    investmentId: "INV-18801",
    planLabel: "Conservative · 2 yrs",
    planName: "Conservative Growth",
    currency: "USD",
    userName: "Isaac Adeyemi",
    initials: "IA",
    avatarColor: "#2A446B",
    principal: "$5,000.00",
    growthForfeited: "−$890.00",
    releasesIn: "Released",
    investmentStarted: "20 Aug 2024",
    tenureDetail: "2 years · matures 20 Aug 2026",
    valueAtNotice: "$5,890.00",
    noticeGivenAt: "20 Aug 2026, 11:02 WAT",
    releaseDateAt: "18 Nov 2026, 00:05 WAT",
    acknowledged: "Checkbox + typed EXIT",
    noticeDate: "20 Aug 2026",
    releaseDate: "18 Nov 2026",
    releaseHint: "released",
    status: "Released",
    statusLabel: "Released",
    timeline: [
      { label: "Notice submitted · growth paused", detail: "20 Aug 2026", state: "done" },
      { label: "User can cancel until release", detail: "Window closed", state: "done" },
      { label: "Principal released to USD wallet", detail: "18 Nov 2026, 00:05", state: "done" },
    ],
    infoNote: EARLY_EXIT_INFO,
  },
  {
    id: "e4",
    investmentId: "INV-20440",
    planLabel: "Balanced · 1 yr",
    planName: "Balanced Growth",
    currency: "NGN",
    userName: "Aisha Musa",
    initials: "AM",
    avatarColor: "#D42620",
    principal: "₦2,500,000",
    growthForfeited: "−₦180,000",
    releasesIn: "19 days",
    investmentStarted: "01 Oct 2025",
    tenureDetail: "1 year · matures 01 Oct 2026",
    valueAtNotice: "₦2,680,000",
    noticeGivenAt: "01 Oct 2026, 14:20 WAT",
    releaseDateAt: "30 Dec 2026, 00:05 WAT",
    acknowledged: "Checkbox + typed EXIT",
    noticeDate: "01 Oct 2026",
    releaseDate: "30 Dec 2026",
    releaseHint: "in 19 days",
    status: "Pending release",
    statusLabel: "Notice given",
    timeline: [
      { label: "Notice submitted · growth paused", detail: "01 Oct 2026", state: "done" },
      { label: "User can cancel until release", detail: "Any time before 30 Dec", state: "done" },
      { label: "Principal released to NGN wallet", detail: "30 Dec 2026, 00:05", state: "upcoming" },
    ],
    infoNote: EARLY_EXIT_INFO,
  },
  {
    id: "e5",
    investmentId: "INV-17660",
    planLabel: "Aggressive · 3 yrs",
    planName: "Aggressive Growth",
    currency: "USD",
    userName: "Fatima Bello",
    initials: "FB",
    avatarColor: "#DD9316",
    principal: "$8,000.00",
    growthForfeited: "−$0.00",
    releasesIn: "Cancelled",
    investmentStarted: "02 Jul 2023",
    tenureDetail: "3 years · matures 02 Jul 2026",
    valueAtNotice: "$8,000.00",
    noticeGivenAt: "02 Jul 2026, 16:05 WAT",
    releaseDateAt: "-",
    acknowledged: "Checkbox + typed EXIT",
    noticeDate: "02 Jul 2026",
    releaseDate: "-",
    releaseHint: "cancelled",
    status: "Cancelled",
    statusLabel: "Cancelled",
    timeline: [
      { label: "Notice submitted · growth paused", detail: "02 Jul 2026", state: "done" },
      { label: "User cancelled notice", detail: "Growth restored in full", state: "done" },
      { label: "Principal released to USD wallet", detail: "Not scheduled", state: "upcoming" },
    ],
    infoNote: EARLY_EXIT_INFO,
  },
  {
    id: "e6",
    investmentId: "INV-21004",
    planLabel: "Conservative · 4 yrs",
    planName: "Conservative Growth",
    currency: "USD",
    userName: "Kwame Boateng",
    initials: "KB",
    avatarColor: "#7A5AF8",
    principal: "$12,500.00",
    growthForfeited: "−$2,140.00",
    releasesIn: "16 days",
    investmentStarted: "28 Sep 2022",
    tenureDetail: "4 years · matures 28 Sep 2026",
    valueAtNotice: "$14,640.00",
    noticeGivenAt: "28 Sep 2026, 08:55 WAT",
    releaseDateAt: "27 Dec 2026, 00:05 WAT",
    acknowledged: "Checkbox + typed EXIT",
    noticeDate: "28 Sep 2026",
    releaseDate: "27 Dec 2026",
    releaseHint: "in 16 days",
    status: "Pending release",
    statusLabel: "Notice given",
    timeline: [
      { label: "Notice submitted · growth paused", detail: "28 Sep 2026", state: "done" },
      { label: "User can cancel until release", detail: "Any time before 27 Dec", state: "done" },
      { label: "Principal released to USD wallet", detail: "27 Dec 2026, 00:05", state: "upcoming" },
    ],
    infoNote: EARLY_EXIT_INFO,
  },
  {
    id: "e7",
    investmentId: "INV-19550",
    planLabel: "Balanced · 2 yrs",
    planName: "Balanced Growth",
    currency: "NGN",
    userName: "Chioma Okeke",
    initials: "CO",
    avatarColor: "#0E9384",
    principal: "₦3,000,000.00",
    growthForfeited: "−₦420,000",
    releasesIn: "8 days",
    investmentStarted: "10 Sep 2024",
    tenureDetail: "2 years · matures 10 Sep 2026",
    valueAtNotice: "₦3,420,000.00",
    noticeGivenAt: "10 Sep 2026, 12:30 WAT",
    releaseDateAt: "09 Dec 2026, 00:05 WAT",
    acknowledged: "Checkbox + typed EXIT",
    noticeDate: "10 Sep 2026",
    releaseDate: "09 Dec 2026",
    releaseHint: "in 8 days",
    status: "Pending release",
    statusLabel: "Notice given",
    timeline: [
      { label: "Notice submitted · growth paused", detail: "10 Sep 2026", state: "done" },
      { label: "User can cancel until release", detail: "Any time before 09 Dec", state: "done" },
      { label: "Principal released to NGN wallet", detail: "09 Dec 2026, 00:05", state: "upcoming" },
    ],
    infoNote: EARLY_EXIT_INFO,
  },
];

export type KycStatus = "Approved" | "Pending" | "Rejected" | "Not started" | "Resubmit";
export type UserStatus = "Active" | "Frozen";
export type UserSegment = "all" | "investors" | "buyers" | "frozen";

export type AdminUser = {
  id: string;
  userCode: string;
  name: string;
  email: string;
  phone: string;
  initials: string;
  avatarColor: string;
  country: string;
  countryCode: string;
  kyc: KycStatus;
  walletUsd: string;
  walletNgn: string;
  usdLocked: string;
  usdPending: string;
  ngnLocked: string;
  ngnPending: string;
  usdBank: string;
  ngnBank: string;
  investmentsCount: number;
  investmentsValue: string;
  joined: string;
  lastSignIn: string;
  displayCurrency: "NGN" | "USD";
  status: UserStatus;
  segment: "investor" | "buyer" | "both";
  verificationNote: string;
  riskNote: string;
  freezeInfo?: {
    frozenOn: string;
    reason: string;
  };
  verification?: {
    provider: string;
    method: string;
    matchedName: string;
    matchedDob: string;
    decision: string;
    attempts: string;
    history: { title: string; at: string }[];
  };
  payoutAccounts?: { name: string; detail: string; copyValue: string }[];
  cards?: { brand: string; detail: string }[];
  transactions?: {
    reference: string;
    type: string;
    amount: string;
    amountTone: "credit" | "debit" | "neutral";
    date: string;
    status: "Successful" | "Pending" | "Failed";
  }[];
  investmentSummary?: {
    investedUsd: string;
    investedUsdNote: string;
    currentUsd: string;
    currentUsdGain: string;
    investedNgn: string;
    investedNgnNote: string;
    currentNgn: string;
    currentNgnGain: string;
  };
  investments?: {
    name: string;
    meta: string;
    principal: string;
    valueToday: string;
    maturity: string;
    status: "Active" | "Matured";
  }[];
  purchases?: {
    product: string;
    meta: string;
    amount: string;
    payment: "Paid" | "Renewal failed" | "Expired";
    accessTitle: string;
    accessNote: string;
  }[];
  supportTickets?: {
    title: string;
    meta: string;
    category: string;
    assignee: string;
    status: "Open" | "Resolved";
  }[];
  activity?: {
    title: string;
    detail: string;
    icon: "monitor" | "money" | "user-edit" | "chart" | "lock";
    badge?: "Admin action";
  }[];
};

export const USER_SEGMENTS = [
  { key: "all" as const, label: "All users", count: "12,480", noun: "users" },
  { key: "investors" as const, label: "Investors", count: "4,312", noun: "investors" },
  { key: "buyers" as const, label: "Buyers", count: "2,905", noun: "buyers" },
  { key: "frozen" as const, label: "Frozen", count: "14", noun: "frozen accounts" },
];

export function walletBalancesLabel(user: Pick<AdminUser, "walletUsd" | "walletNgn">) {
  const parts: string[] = [];
  if (user.walletUsd && user.walletUsd !== "$0.00") parts.push(user.walletUsd);
  if (user.walletNgn && user.walletNgn !== "₦0.00") parts.push(user.walletNgn);
  return parts.join(" · ") || "$0.00";
}

/** Figma Admin CMS · User sheet · Investments tab (Isaac Adeyemi) */
export const DEFAULT_INVESTMENT_SUMMARY = {
  investedUsd: "$23,000.00",
  investedUsdNote: "3 active",
  currentUsd: "$28,262.51",
  currentUsdGain: "+$5,262.51",
  investedNgn: "₦2,250,000.00",
  investedNgnNote: "2 active",
  currentNgn: "₦2,652,016.40",
  currentNgnGain: "+₦402,016.40",
} as const;

export const DEFAULT_INVESTMENTS: NonNullable<AdminUser["investments"]> = [
  {
    name: "Balanced · USD",
    meta: "INV-24817 · 3 yrs",
    principal: "$10,000.00",
    valueToday: "$13,600.42",
    maturity: "16 May 2028",
    status: "Active",
  },
  {
    name: "Aggressive · USD",
    meta: "INV-26391 · 5 yrs",
    principal: "$8,000.00",
    valueToday: "$8,968.09",
    maturity: "10 Jun 2031",
    status: "Active",
  },
  {
    name: "Conservative · USD",
    meta: "INV-26033 · 1 yr",
    principal: "$5,000.00",
    valueToday: "$5,694.00",
    maturity: "02 Mar 2027",
    status: "Active",
  },
  {
    name: "Aggressive · NGN",
    meta: "INV-26877 · 2 yrs",
    principal: "₦1,500,000",
    valueToday: "₦1,854,530",
    maturity: "10 Jan 2028",
    status: "Active",
  },
  {
    name: "Conservative · USD",
    meta: "INV-21904 · 1 yr",
    principal: "$2,500.00",
    valueToday: "$2,975.00",
    maturity: "14 Oct 2025",
    status: "Matured",
  },
];

/** Figma Admin CMS · User sheet · Purchases tab (Isaac Adeyemi) */
export const DEFAULT_PURCHASES: NonNullable<AdminUser["purchases"]> = [
  {
    product: "Market Mastery",
    meta: "Course · 6 months",
    amount: "$149.00",
    payment: "Paid",
    accessTitle: "Delivered 28 May",
    accessNote: "Expires 28 Nov 2026",
  },
  {
    product: "Group Mentorship",
    meta: "Mentorship · monthly",
    amount: "$99.00 / mo",
    payment: "Renewal failed",
    accessTitle: "Delivered 01 Aug",
    accessNote: "Access until 08 Dec",
  },
  {
    product: "Advanced Strategy",
    meta: "Course · one-time",
    amount: "₦300,000.00",
    payment: "Paid",
    accessTitle: "Delivered 14 Sep",
    accessNote: "Lifetime",
  },
  {
    product: "Private consultation",
    meta: "$50 fee",
    amount: "$50.00",
    payment: "Paid",
    accessTitle: "Calendly sent",
    accessNote: "Booked 02 Dec",
  },
  {
    product: "Foundation",
    meta: "Course · 3 months",
    amount: "$59.00",
    payment: "Expired",
    accessTitle: "Delivered 12 May",
    accessNote: "Expired 12 Aug",
  },
];

/** Figma Admin CMS · User sheet · Support tab (Isaac Adeyemi) */
export const DEFAULT_SUPPORT_TICKETS: NonNullable<AdminUser["supportTickets"]> = [
  {
    title: "Withdrawal still under review",
    meta: "#TCK-10501 · 12m ago",
    category: "Withdrawals",
    assignee: "Unassigned",
    status: "Open",
  },
  {
    title: "Withdrawal still under review",
    meta: "#TCK-10482 · 25 Nov",
    category: "Withdrawals",
    assignee: "Amaka O.",
    status: "Resolved",
  },
  {
    title: "How is daily growth calculated?",
    meta: "#TCK-10207 · 03 Nov",
    category: "Investments",
    assignee: "Chidi E.",
    status: "Resolved",
  },
];

/** Figma Admin CMS · User sheet · Activity tab (Isaac Adeyemi) */
export const DEFAULT_ACTIVITY: NonNullable<AdminUser["activity"]> = [
  {
    title: "Signed in",
    detail: "Chrome on Windows · Lagos · today 08:12",
    icon: "monitor",
  },
  {
    title: "Funded USD wallet",
    detail: "$2,500.00 via Stripe · 01 Dec, 09:32",
    icon: "money",
  },
  {
    title: "Withdrawal reviewed",
    detail: "WDR-55K90T2A approved by Amaka O. · 01 Dec, 09:42",
    icon: "user-edit",
    badge: "Admin action",
  },
  {
    title: "Started an investment",
    detail: "Aggressive Growth · $8,000.00 · 10 Jun",
    icon: "chart",
  },
  {
    title: "Enabled two-factor authentication",
    detail: "Authenticator app · 12 Mar",
    icon: "lock",
  },
];

export const USERS: AdminUser[] = [
  {
    id: "u1",
    userCode: "USR-004812",
    name: "Isaac Adeyemi",
    email: "isaac.adeyemi@gmail.com",
    phone: "+234 803 214 4471",
    initials: "IA",
    avatarColor: "#2A446B",
    country: "Nigeria",
    countryCode: "NG",
    kyc: "Approved",
    walletUsd: "$36,813.28",
    walletNgn: "₦42,000.00",
    usdLocked: "$23,000.00",
    usdPending: "$1,500.00",
    ngnLocked: "₦2,250,000.00",
    ngnPending: "₦0.00",
    usdBank: "Chase · •••• 6620",
    ngnBank: "GTBank · 0123452290",
    investmentsCount: 5,
    investmentsValue: "$23,000",
    joined: "12 Mar 2026",
    lastSignIn: "Today, 08:12 · Lagos, NG",
    displayCurrency: "NGN",
    status: "Active",
    segment: "both",
    verificationNote: "Dojah · BVN + selfie · 12 Mar 2026",
    riskNote: "No rapid deposit-withdraw cycles or shared devices",
    investmentSummary: { ...DEFAULT_INVESTMENT_SUMMARY },
    investments: [...DEFAULT_INVESTMENTS],
    purchases: [...DEFAULT_PURCHASES],
    supportTickets: [...DEFAULT_SUPPORT_TICKETS],
    activity: [...DEFAULT_ACTIVITY],
    verification: {
      provider: "Dojah · DJ-7Q2K9001",
      method: "BVN (ending 4471) + selfie liveness",
      matchedName: "Isaac Adeyemi",
      matchedDob: "14 Jun 1992",
      decision: "Approved automatically · 12 Mar 2026, 15:14",
      attempts: "1 of 3",
      history: [
        { title: "Approved by Dojah", at: "12 Mar 2026, 15:14" },
        { title: "Selfie liveness passed", at: "12 Mar 2026, 15:12" },
        { title: "BVN submitted", at: "12 Mar 2026, 15:10" },
      ],
    },
    payoutAccounts: [
      {
        name: "GTBank",
        detail: "0123452290 · NGN · name matched",
        copyValue: "0123452290",
      },
      {
        name: "Access Bank",
        detail: "0123450815 · NGN · name matched",
        copyValue: "0123450815",
      },
      {
        name: "Chase Bank",
        detail: "•••• 6620 · USD · name matched",
        copyValue: "6620",
      },
      {
        name: "PayPal",
        detail: "i•••••i@gmail.com · USD",
        copyValue: "isaac.adeyemi@gmail.com",
      },
    ],
    cards: [
      {
        brand: "Visa",
        detail: "•••• 4821 · expires 08/28 · used for Group Mentorship",
      },
    ],
    transactions: [
      {
        reference: "DEP-8F3K21Q7",
        type: "Deposit · Stripe",
        amount: "+$2,500.00",
        amountTone: "credit",
        date: "01 Dec, 09:32",
        status: "Successful",
      },
      {
        reference: "WDR-55K90T2A",
        type: "Withdrawal · Chase",
        amount: "\u2212$1,500.00",
        amountTone: "debit",
        date: "30 Nov, 15:06",
        status: "Pending",
      },
      {
        reference: "GRW-1130021",
        type: "Daily growth",
        amount: "+$15.94",
        amountTone: "credit",
        date: "30 Nov, 00:05",
        status: "Successful",
      },
      {
        reference: "SUB-30418",
        type: "Group Mentorship",
        amount: "\u2212$99.00",
        amountTone: "debit",
        date: "01 Nov, 07:00",
        status: "Successful",
      },
      {
        reference: "INV-26391",
        type: "Investment · Aggressive",
        amount: "\u2212$8,000.00",
        amountTone: "debit",
        date: "10 Jun, 09:12",
        status: "Successful",
      },
      {
        reference: "DEP-7H2M90XA",
        type: "Deposit · PayPal",
        amount: "$500.00",
        amountTone: "neutral",
        date: "30 Oct, 11:21",
        status: "Failed",
      },
    ],
  },
  {
    id: "u2",
    userCode: "USR-019CO",
    name: "Chiamaka Obi",
    email: "chiamaka.obi@yahoo.com",
    phone: "+234 803 112 8890",
    initials: "CO",
    avatarColor: "#0E8938",
    country: "Nigeria",
    countryCode: "NG",
    kyc: "Pending",
    walletUsd: "$0.00",
    walletNgn: "₦850,000.00",
    usdLocked: "$0.00",
    usdPending: "$0.00",
    ngnLocked: "₦0.00",
    ngnPending: "₦0.00",
    usdBank: "Not linked",
    ngnBank: "GTBank · ···4410",
    investmentsCount: 0,
    investmentsValue: "$0",
    joined: "28 Nov 2026",
    lastSignIn: "Today, 10:22 · Lagos, NG",
    displayCurrency: "NGN",
    status: "Active",
    segment: "buyer",
    verificationNote: "Pending · BVN review",
    riskNote: "No risk flags",
  },
  {
    id: "u3",
    userCode: "USR-018DM",
    name: "Daniel Mensah",
    email: "d.mensah@outlook.com",
    phone: "+233 24 555 0192",
    initials: "DM",
    avatarColor: "#DD9316",
    country: "Ghana",
    countryCode: "GH",
    kyc: "Approved",
    walletUsd: "$12,400.00",
    walletNgn: "₦0.00",
    usdLocked: "$1,200.00",
    usdPending: "$0.00",
    ngnLocked: "₦0.00",
    ngnPending: "₦0.00",
    usdBank: "Ecobank · ···2201",
    ngnBank: "Not linked",
    investmentsCount: 2,
    investmentsValue: "$10,000",
    joined: "04 Jun 2026",
    lastSignIn: "Yesterday, 19:40 · Accra, GH",
    displayCurrency: "USD",
    status: "Active",
    segment: "both",
    verificationNote: "Approved · Passport + selfie",
    riskNote: "No risk flags",
  },
  {
    id: "u4",
    userCode: "USR-044FB",
    name: "Fatima Bello",
    email: "fatimab@gmail.com",
    phone: "+234 809 220 1188",
    initials: "FB",
    avatarColor: "#D42620",
    country: "Nigeria",
    countryCode: "NG",
    kyc: "Rejected",
    walletUsd: "$0.00",
    walletNgn: "₦120,000.00",
    usdLocked: "$0.00",
    usdPending: "$0.00",
    ngnLocked: "₦0.00",
    ngnPending: "₦0.00",
    usdBank: "Not linked",
    ngnBank: "Access · ···2291",
    investmentsCount: 0,
    investmentsValue: "$0",
    joined: "19 Nov 2026",
    lastSignIn: "2 days ago · Abuja, NG",
    displayCurrency: "NGN",
    status: "Active",
    segment: "buyer",
    verificationNote: "Rejected · Document mismatch",
    riskNote: "Watchlist review recommended",
  },
  {
    id: "u5",
    userCode: "USR-055KA",
    name: "Kwame Asante",
    email: "kwame.asante@gmail.com",
    phone: "+233 20 444 8811",
    initials: "KA",
    avatarColor: "#1E304C",
    country: "Ghana",
    countryCode: "GH",
    kyc: "Resubmit",
    walletUsd: "$1,500.00",
    walletNgn: "₦0.00",
    usdLocked: "$0.00",
    usdPending: "$0.00",
    ngnLocked: "₦0.00",
    ngnPending: "₦0.00",
    usdBank: "Fidelity · ···3301",
    ngnBank: "Not linked",
    investmentsCount: 0,
    investmentsValue: "$0",
    joined: "25 Nov 2026",
    lastSignIn: "Today, 11:05 · Accra, GH",
    displayCurrency: "USD",
    status: "Active",
    segment: "buyer",
    verificationNote: "Resubmit requested · Selfie blur",
    riskNote: "No risk flags",
  },
  {
    id: "u6",
    userCode: "USR-066AM",
    name: "Aisha Musa",
    email: "aisha.musa@gmail.com",
    phone: "+234 701 882 4410",
    initials: "AM",
    avatarColor: "#505050",
    country: "Nigeria",
    countryCode: "NG",
    kyc: "Approved",
    walletUsd: "$0.00",
    walletNgn: "₦2,310,000.00",
    usdLocked: "$0.00",
    usdPending: "$0.00",
    ngnLocked: "₦750,000.00",
    ngnPending: "₦0.00",
    usdBank: "Not linked",
    ngnBank: "UBA · ···5521",
    investmentsCount: 1,
    investmentsValue: "₦750,000",
    joined: "02 Feb 2026",
    lastSignIn: "5 hours ago · Lagos, NG",
    displayCurrency: "NGN",
    status: "Frozen",
    segment: "investor",
    verificationNote: "Dojah · BVN + selfie · 02 Feb 2026",
    riskNote: "Account frozen by compliance",
    freezeInfo: {
      frozenOn: "28 Nov 2026 by Chidi E.",
      reason: "Suspicious activity under investigation",
    },
  },
  {
    id: "u7",
    userCode: "USR-088SM",
    name: "Sofia Martins",
    email: "sofia.m@proton.me",
    phone: "+351 912 345 678",
    initials: "SM",
    avatarColor: "#0B6B2B",
    country: "Portugal",
    countryCode: "PT",
    kyc: "Approved",
    walletUsd: "$58,920.10",
    walletNgn: "₦0.00",
    usdLocked: "$12,000.00",
    usdPending: "$0.00",
    ngnLocked: "₦0.00",
    ngnPending: "₦0.00",
    usdBank: "Millennium · ···3301",
    ngnBank: "Not linked",
    investmentsCount: 3,
    investmentsValue: "$45,000",
    joined: "17 Jan 2026",
    lastSignIn: "9 days ago · Lisbon, PT",
    displayCurrency: "USD",
    status: "Active",
    segment: "investor",
    verificationNote: "Approved · Government ID",
    riskNote: "No risk flags",
  },
  {
    id: "u8",
    userCode: "USR-099LC",
    name: "Liam Carter",
    email: "liam.carter@icloud.com",
    phone: "+44 7700 900123",
    initials: "LC",
    avatarColor: "#6E829B",
    country: "United Kingdom",
    countryCode: "GB",
    kyc: "Not started",
    walletUsd: "$0.00",
    walletNgn: "₦0.00",
    usdLocked: "$0.00",
    usdPending: "$0.00",
    ngnLocked: "₦0.00",
    ngnPending: "₦0.00",
    usdBank: "Not linked",
    ngnBank: "Not linked",
    investmentsCount: 0,
    investmentsValue: "$0",
    joined: "30 Nov 2026",
    lastSignIn: "3 days ago · London, GB",
    displayCurrency: "USD",
    status: "Active",
    segment: "buyer",
    verificationNote: "Not started",
    riskNote: "No risk flags",
  },
];

export const KYC_STYLES: Record<KycStatus, string> = {
  Approved: "bg-[#E7F5EC] text-[#0E8938] ring-transparent",
  Pending: "bg-[#FFFBE7] text-[#E8C309] ring-transparent",
  Rejected: "bg-[#FBE9E9] text-[#C1231D] ring-transparent",
  "Not started": "bg-[#F2F4F7] text-[#344054] ring-transparent",
  Resubmit: "bg-[#FFFBE7] text-[#E8C309] ring-transparent",
};

export const STATUS_STYLES: Record<UserStatus, string> = {
  Active: "bg-[#E7F5EC] text-[#0E8938] ring-transparent",
  Frozen: "bg-[#FBE9E9] text-[#C1231D] ring-transparent",
};

export function segmentLabel(segment: AdminUser["segment"]) {
  if (segment === "both") return "Investor · Buyer";
  if (segment === "investor") return "Investor";
  return "Buyer";
}

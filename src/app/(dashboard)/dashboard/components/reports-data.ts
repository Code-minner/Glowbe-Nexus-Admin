export const REPORT_KPIS = [
  {
    label: "Product revenue · Q4",
    value: "$118,420",
    trend: "+4.2%",
    trendNote: "vs Q3",
    icon: "receipt" as const,
  },
  {
    label: "Net deposits · Q4",
    value: "$612,400",
    trend: "+8.1%",
    trendNote: "vs Q3",
    icon: "money-receive" as const,
  },
  {
    label: "New investors · Q4",
    value: "1,036",
    trend: "+22%",
    trendNote: "vs Q3",
    icon: "people-group" as const,
  },
  {
    label: "30-day retention",
    value: "71%",
    trend: "+3 pts",
    trendNote: "vs Q3",
    icon: "chart-2" as const,
  },
];

export const REVENUE_SERIES = [
  { label: "Jul", courses: 24, mentorship: 18, consultations: 12 },
  { label: "Aug", courses: 28, mentorship: 22, consultations: 14 },
  { label: "Sep", courses: 31, mentorship: 20, consultations: 16 },
  { label: "Oct", courses: 34, mentorship: 26, consultations: 18 },
  { label: "Nov", courses: 38, mentorship: 28, consultations: 20 },
  { label: "Dec", courses: 42, mentorship: 32, consultations: 22 },
] as const;

export const REVENUE_MAX = 100;

/** Figma stacked bar: dark navy, slate, light silver. */
export const REVENUE_LEGEND = [
  { key: "courses", label: "Courses", color: "#284169" },
  { key: "mentorship", label: "Mentorship", color: "#6E829B" },
  { key: "consultations", label: "Consultations", color: "#B9C3CD" },
] as const;

export const TOP_PRODUCTS = [
  {
    name: "Group Mentorship",
    meta: "951 renewals",
    amount: "$94,149",
    icon: "people-group" as const,
  },
  {
    name: "Market Mastery",
    meta: "412 orders",
    amount: "$58,930",
    icon: "book" as const,
  },
  {
    name: "Foundation",
    meta: "388 orders",
    amount: "$24,822",
    icon: "book" as const,
  },
  {
    name: "Advanced Strategy",
    meta: "131 orders",
    amount: "$39,412",
    icon: "book" as const,
  },
  {
    name: "Premium Mentorship",
    meta: "289 renewals",
    amount: "$57,511",
    icon: "people-group" as const,
  },
];

export const SCHEDULED_EXPORTS = [
  {
    id: "1",
    name: "Revenue by period (CSV)",
    cadence: "Monthly · 1st at 08:00",
    email: "finance@glowbenexus.com",
  },
  {
    id: "2",
    name: "Deposits & withdrawals (CSV)",
    cadence: "Weekly · Mondays",
    email: "ops@glowbenexus.com",
  },
  {
    id: "3",
    name: "Portfolio distribution (CSV)",
    cadence: "Monthly",
    email: "talkit@glowbenexus.com",
  },
];

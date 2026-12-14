export type TicketStatus =
  | "Open"
  | "In progress"
  | "Awaiting user"
  | "Resolved"
  | "Closed";

export type TicketPriority = "High" | "Normal" | "Low";

export type SupportTicket = {
  id: string;
  ticketId: string;
  title: string;
  userName: string;
  initials: string;
  avatarColor: string;
  category: string;
  priority: TicketPriority;
  assignee: string;
  lastUpdate: string;
  status: TicketStatus;
};

export const TICKET_STATUS_TABS = [
  { key: "Open" as const, label: "Open", count: "11", noun: "open tickets" },
  {
    key: "In progress" as const,
    label: "In progress",
    count: "7",
    noun: "in-progress tickets",
  },
  {
    key: "Awaiting user" as const,
    label: "Awaiting user",
    count: "5",
    noun: "awaiting-user tickets",
  },
  {
    key: "Resolved" as const,
    label: "Resolved",
    count: "214",
    noun: "resolved tickets",
  },
  { key: "Closed" as const, label: "Closed", count: "1,082", noun: "closed tickets" },
];

export const PRIORITY_STYLES: Record<TicketPriority, string> = {
  High: "bg-[#FBE9E9] text-[#D42620]",
  Normal: "bg-[#FEF6E8] text-[#AD7311]",
  Low: "bg-[#E7F6EC] text-[#0E8938]",
};

export const PRIORITY_FLAG: Record<TicketPriority, string> = {
  High: "#D42620",
  Normal: "#AD7311",
  Low: "#0E8938",
};

export const SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: "t1",
    ticketId: "#TCK-10501",
    title: "Withdrawal still under review",
    userName: "Isaac Adeyemi",
    initials: "IA",
    avatarColor: "#2A446B",
    category: "Withdrawals",
    priority: "High",
    assignee: "Unassigned",
    lastUpdate: "12m ago",
    status: "Open",
  },
  {
    id: "t2",
    ticketId: "#TCK-10498",
    title: "Course link not received",
    userName: "Chiamaka Obi",
    initials: "CO",
    avatarColor: "#0E8938",
    category: "Courses",
    priority: "High",
    assignee: "Amaka O.",
    lastUpdate: "40m ago",
    status: "Open",
  },
  {
    id: "t3",
    ticketId: "#TCK-10495",
    title: "How do I change my BVN?",
    userName: "Fatima Bello",
    initials: "FB",
    avatarColor: "#AD7311",
    category: "Verification",
    priority: "Normal",
    assignee: "Chidi E.",
    lastUpdate: "2h ago",
    status: "Open",
  },
  {
    id: "t4",
    ticketId: "#TCK-10490",
    title: "Daily growth looks lower today",
    userName: "Daniel Mensah",
    initials: "DM",
    avatarColor: "#6C6C6C",
    category: "Investments",
    priority: "Normal",
    assignee: "Unassigned",
    lastUpdate: "3h ago",
    status: "Open",
  },
  {
    id: "t5",
    ticketId: "#TCK-10487",
    title: "Cancel Premium mentorship",
    userName: "Sofia Martins",
    initials: "SM",
    avatarColor: "#D42620",
    category: "Mentorship",
    priority: "Low",
    assignee: "Amaka O.",
    lastUpdate: "5h ago",
    status: "Open",
  },
  {
    id: "t6",
    ticketId: "#TCK-10480",
    title: "Deposit pending for 2 days",
    userName: "Kwame Asante",
    initials: "KA",
    avatarColor: "#2A446B",
    category: "Deposits",
    priority: "High",
    assignee: "Chidi E.",
    lastUpdate: "1h ago",
    status: "In progress",
  },
  {
    id: "t7",
    ticketId: "#TCK-10472",
    title: "FX rate looks wrong on conversion",
    userName: "Ngozi Okeke",
    initials: "NO",
    avatarColor: "#0E8938",
    category: "Payments",
    priority: "Normal",
    assignee: "Amaka O.",
    lastUpdate: "4h ago",
    status: "In progress",
  },
  {
    id: "t8",
    ticketId: "#TCK-10461",
    title: "Need invoice for mentorship purchase",
    userName: "Rahul Patel",
    initials: "RP",
    avatarColor: "#AD7311",
    category: "Billing",
    priority: "Low",
    assignee: "Unassigned",
    lastUpdate: "6h ago",
    status: "In progress",
  },
  {
    id: "t9",
    ticketId: "#TCK-10455",
    title: "Can you confirm my bank details?",
    userName: "Amina Yusuf",
    initials: "AY",
    avatarColor: "#6C6C6C",
    category: "Withdrawals",
    priority: "Normal",
    assignee: "Chidi E.",
    lastUpdate: "1d ago",
    status: "Awaiting user",
  },
  {
    id: "t10",
    ticketId: "#TCK-10440",
    title: "Selfie failed on second attempt",
    userName: "Tunde Bakare",
    initials: "TB",
    avatarColor: "#D42620",
    category: "Verification",
    priority: "High",
    assignee: "Amaka O.",
    lastUpdate: "2d ago",
    status: "Awaiting user",
  },
  {
    id: "t11",
    ticketId: "#TCK-10482",
    title: "Withdrawal still under review",
    userName: "Isaac Adeyemi",
    initials: "IA",
    avatarColor: "#2A446B",
    category: "Withdrawals",
    priority: "Normal",
    assignee: "Amaka O.",
    lastUpdate: "25 Nov",
    status: "Resolved",
  },
  {
    id: "t12",
    ticketId: "#TCK-10207",
    title: "How is daily growth calculated?",
    userName: "Isaac Adeyemi",
    initials: "IA",
    avatarColor: "#2A446B",
    category: "Investments",
    priority: "Low",
    assignee: "Chidi E.",
    lastUpdate: "03 Nov",
    status: "Resolved",
  },
  {
    id: "t13",
    ticketId: "#TCK-10112",
    title: "Account access restored",
    userName: "Chiamaka Obi",
    initials: "CO",
    avatarColor: "#0E8938",
    category: "Account",
    priority: "Normal",
    assignee: "Amaka O.",
    lastUpdate: "12 Oct",
    status: "Closed",
  },
];

export type Announcement = {
  id: string;
  title: string;
  audience: string;
  status: "Draft" | "Scheduled" | "Sent";
  updated: string;
};

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: "a1",
    title: "Scheduled maintenance · Sunday 02:00–04:00 UTC",
    audience: "All users",
    status: "Scheduled",
    updated: "2h ago",
  },
  {
    id: "a2",
    title: "New Premium mentorship seats open",
    audience: "Academy buyers",
    status: "Sent",
    updated: "3d ago",
  },
  {
    id: "a3",
    title: "FX corridor update for NGN",
    audience: "Nigeria users",
    status: "Draft",
    updated: "1w ago",
  },
];

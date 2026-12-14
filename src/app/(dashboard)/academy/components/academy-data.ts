export type PriceOption = {
  label: string;
  usd: string;
  ngn: string;
  accessUrl: string;
  accessUrlSet: boolean;
  ngnFixed?: boolean;
};

export type CourseLevel = "01 · Beginner" | "02 · Intermediate" | "03 · Advanced";

export type Course = {
  id: string;
  name: string;
  meta: string;
  slug: string;
  courseNumber: string;
  level: CourseLevel;
  description: string;
  thumbnailName: string;
  thumbnailMeta: string;
  published: boolean;
  prices: PriceOption[];
};

export const COURSE_LEVEL_OPTIONS: CourseLevel[] = [
  "01 · Beginner",
  "02 · Intermediate",
  "03 · Advanced",
];

export type MentorshipBilling =
  | "Monthly subscription"
  | "Annual subscription"
  | "Application · $50 consultation (non-refundable)";

export type MentorshipTier = {
  id: string;
  name: string;
  icon: "group" | "crown";
  price: string;
  priceUsd: string;
  billing: MentorshipBilling;
  members: string;
  membersSubtitle: string;
  benefits: string;
  link: string;
  accessLink: string;
  enabled: boolean;
};

export const MENTORSHIP_BILLING_OPTIONS: MentorshipBilling[] = [
  "Monthly subscription",
  "Annual subscription",
  "Application · $50 consultation (non-refundable)",
];

export type PurchaseType = "All" | "Courses" | "Mentorship" | "Consultations";

export type PaymentStatus = "Paid" | "Renewal failed" | "Refunded";

export type Purchase = {
  id: string;
  orderId: string;
  orderedAt: string;
  buyerName: string;
  initials: string;
  avatarColor: string;
  product: string;
  productMeta: string;
  amount: string;
  payment: PaymentStatus;
  linkDelivery: string;
  linkTone: "ok" | "warn" | "error";
  expires: string;
  type: Exclude<PurchaseType, "All">;
};

export type PrivateStatus = "New" | "Booked" | "Converted" | "Declined";

export type PrivateApplication = {
  id: string;
  applicationId: string;
  name: string;
  email: string;
  phone: string;
  initials: string;
  avatarColor: string;
  level: string;
  levelDetail: string;
  experience: string;
  capitalRange: string;
  capitalRangeDetail: string;
  availability: string;
  goals: string;
  feeLabel: string;
  feeDetail: string;
  calendly: string;
  calendlyDetail: string;
  calendlyTone: "ok" | "warn" | "pending";
  applied: string;
  appliedDetail: string;
  agreedPrice: string;
  accessLink: string;
  adminNotes: string;
  status: PrivateStatus;
};

export const PRIVATE_STATUS_STYLES: Record<PrivateStatus, string> = {
  New: "bg-[#FFFBE7] text-[#E8C309]",
  Booked: "bg-[#E7F5EC] text-[#0E8938]",
  Converted: "bg-[#E8EEF7] text-[#2A446B]",
  Declined: "bg-[#F9F9F9] text-[#6C6C6C]",
};

export const PRIVATE_BILLING_OPTIONS = ["Monthly", "Quarterly", "One-time"] as const;

export const COURSES: Course[] = [
  {
    id: "c1",
    name: "Foundation",
    meta: "Course 01 · Beginner · 612 active enrollments",
    slug: "foundation",
    courseNumber: "Course 01",
    level: "01 · Beginner",
    description:
      "Core market structure, risk basics and the habits every trader needs before sizing up.",
    thumbnailName: "foundation-cover.jpg",
    thumbnailMeta: "1200 × 675 · 162 KB",
    published: true,
    prices: [
      {
        label: "One-time",
        usd: "$49",
        ngn: "₦75,000 fixed",
        accessUrl: "drive.google.com/drive/folders/1Found",
        accessUrlSet: true,
        ngnFixed: true,
      },
      {
        label: "3 months",
        usd: "$59",
        ngn: "≈ ₦85,686",
        accessUrl: "youtube.com/playlist?list=PLgFound3",
        accessUrlSet: true,
      },
      {
        label: "6 months",
        usd: "$79",
        ngn: "≈ ₦114,732",
        accessUrl: "youtube.com/playlist?list=PLgFound6",
        accessUrlSet: true,
      },
      {
        label: "12 months",
        usd: "$99",
        ngn: "≈ ₦143,778",
        accessUrl: "youtube.com/playlist?list=PLgFound12",
        accessUrlSet: true,
      },
    ],
  },
  {
    id: "c2",
    name: "Market Mastery",
    meta: "Course 02 · Intermediate · 447 active enrollments",
    slug: "market-mastery",
    courseNumber: "Course 02",
    level: "02 · Intermediate",
    description:
      "Trade management, multi-timeframe confluence and building a repeatable playbook.",
    thumbnailName: "market-mastery-cover.jpg",
    thumbnailMeta: "1200 × 675 · 176 KB",
    published: true,
    prices: [
      {
        label: "One-time",
        usd: "$99",
        ngn: "₦150,000 fixed",
        accessUrl: "drive.google.com/drive/folders/1Master",
        accessUrlSet: true,
        ngnFixed: true,
      },
      {
        label: "3 months",
        usd: "$119",
        ngn: "≈ ₦172,824",
        accessUrl: "youtube.com/playlist?list=PLgMaster3",
        accessUrlSet: true,
      },
      {
        label: "6 months",
        usd: "$149",
        ngn: "≈ ₦216,393",
        accessUrl: "youtube.com/playlist?list=PLgMaster6",
        accessUrlSet: true,
      },
      {
        label: "12 months",
        usd: "$199",
        ngn: "≈ ₦289,008",
        accessUrl: "youtube.com/playlist?list=PLgMaster12",
        accessUrlSet: true,
      },
    ],
  },
  {
    id: "c3",
    name: "Advanced Strategy",
    meta: "Course 03 · Advanced · 198 active enrollments",
    slug: "advanced-strategy",
    courseNumber: "Course 03",
    level: "03 · Advanced",
    description:
      "Institutional concepts, portfolio-level risk, drawdown management and building a professional trading routine.",
    thumbnailName: "advanced-strategy-cover.jpg",
    thumbnailMeta: "1200 × 675 · 184 KB",
    published: true,
    prices: [
      {
        label: "One-time",
        usd: "$199",
        ngn: "₦300,000 · fixed",
        accessUrl: "drive.google.com/drive/folders",
        accessUrlSet: true,
        ngnFixed: true,
      },
      {
        label: "3 months",
        usd: "$229",
        ngn: "≈ ₦332,577",
        accessUrl: "youtube.com/playlist?list=PLg8",
        accessUrlSet: true,
      },
      {
        label: "6 months",
        usd: "$299",
        ngn: "≈ ₦434,238",
        accessUrl: "youtube.com/playlist?list=PLg8",
        accessUrlSet: true,
      },
      {
        label: "12 months",
        usd: "$399",
        ngn: "≈ ₦579,468",
        accessUrl: "",
        accessUrlSet: false,
      },
    ],
  },
];

export const MENTORSHIP_TIERS: MentorshipTier[] = [
  {
    id: "m1",
    name: "Group mentorship",
    icon: "group",
    price: "$99 / month",
    priceUsd: "99.00",
    billing: "Monthly subscription",
    members: "318 active",
    membersSubtitle: "318 active members",
    benefits: "Weekly live sessions · community access · trade reviews",
    link: "chat.whatsapp.com/KxP9aL2…",
    accessLink: "https://chat.whatsapp.com/KxP9aL2…",
    enabled: true,
  },
  {
    id: "m2",
    name: "Premium mentorship",
    icon: "group",
    price: "$199 / month",
    priceUsd: "199.00",
    billing: "Monthly subscription",
    members: "104 active",
    membersSubtitle: "104 active members",
    benefits: "1:1 check-ins · priority reviews · private channel",
    link: "t.me/+GlowbePremium…",
    accessLink: "https://t.me/+GlowbePremium…",
    enabled: true,
  },
  {
    id: "m3",
    name: "Private mentorship",
    icon: "crown",
    price: "Custom",
    priceUsd: "0.00",
    billing: "Application · $50 consultation (non-refundable)",
    members: "12 active · 3 applications",
    membersSubtitle: "12 active members · 3 applications",
    benefits: "Private coaching · custom plan · Calendly booking",
    link: "calendly.com/glowbe-nexus/private",
    accessLink: "https://calendly.com/glowbe-nexus/private",
    enabled: true,
  },
];

export const PURCHASE_TABS = [
  { key: "All" as const, label: "All", count: "4,930", noun: "orders" },
  { key: "Courses" as const, label: "Courses", count: "3,412", noun: "course orders" },
  { key: "Mentorship" as const, label: "Mentorship", count: "1,402", noun: "mentorship orders" },
  { key: "Consultations" as const, label: "Consultations", count: "116", noun: "consultations" },
];

export const PAYMENT_STATUS_STYLES: Record<PaymentStatus, string> = {
  Paid: "bg-[#E7F5EC] text-[#0E8938]",
  "Renewal failed": "bg-[#FEECEB] text-[#D42620]",
  Refunded: "bg-[#F9F9F9] text-[#6C6C6C]",
};

export const PURCHASES: Purchase[] = [
  {
    id: "p1",
    orderId: "ORD-90211",
    orderedAt: "01 Dec, 14:22",
    buyerName: "Daniel Mensah",
    initials: "DM",
    avatarColor: "#1E304C",
    product: "Market Mastery",
    productMeta: "6 months",
    amount: "$149.00",
    payment: "Paid",
    linkDelivery: "Delivered · 14:23",
    linkTone: "ok",
    expires: "01 Jun 2027",
    type: "Courses",
  },
  {
    id: "p2",
    orderId: "SUB-30418",
    orderedAt: "01 Dec, 11:05",
    buyerName: "Isaac Adeyemi",
    initials: "IA",
    avatarColor: "#2A446B",
    product: "Group Mentorship",
    productMeta: "Monthly",
    amount: "$99.00",
    payment: "Renewal failed",
    linkDelivery: "Access until 05 Dec",
    linkTone: "warn",
    expires: "05 Dec 2026",
    type: "Mentorship",
  },
  {
    id: "p3",
    orderId: "ORD-90188",
    orderedAt: "30 Nov, 19:40",
    buyerName: "Sofia Martins",
    initials: "SM",
    avatarColor: "#0B6B2B",
    product: "Foundation",
    productMeta: "One-time",
    amount: "₦75,000.00",
    payment: "Paid",
    linkDelivery: "Email bounced",
    linkTone: "error",
    expires: "Lifetime",
    type: "Courses",
  },
  {
    id: "p4",
    orderId: "ORD-90102",
    orderedAt: "29 Nov, 09:18",
    buyerName: "Aisha Musa",
    initials: "AM",
    avatarColor: "#D42620",
    product: "Advanced Strategy",
    productMeta: "12 months",
    amount: "$399.00",
    payment: "Refunded",
    linkDelivery: "Revoked",
    linkTone: "error",
    expires: "Revoked",
    type: "Courses",
  },
  {
    id: "p5",
    orderId: "SUB-30390",
    orderedAt: "28 Nov, 16:55",
    buyerName: "Fatima Bello",
    initials: "FB",
    avatarColor: "#DD9316",
    product: "Premium Mentorship",
    productMeta: "Monthly",
    amount: "$199.00",
    payment: "Paid",
    linkDelivery: "Delivered · 16:56",
    linkTone: "ok",
    expires: "28 Dec 2026",
    type: "Mentorship",
  },
  {
    id: "p6",
    orderId: "CON-11044",
    orderedAt: "27 Nov, 13:10",
    buyerName: "Kwame Boateng",
    initials: "KB",
    avatarColor: "#7A5AF8",
    product: "Private consultation",
    productMeta: "$50 fee",
    amount: "$50.00",
    payment: "Paid",
    linkDelivery: "Calendar link sent",
    linkTone: "ok",
    expires: "—",
    type: "Consultations",
  },
];

export const PRIVATE_TABS = [
  { key: "New" as const, label: "New", count: "3", noun: "new" },
  { key: "Booked" as const, label: "Booked", count: "5", noun: "booked" },
  { key: "Converted" as const, label: "Converted", count: "12", noun: "converted" },
  { key: "Declined" as const, label: "Declined", count: "4", noun: "declined" },
];

export const PRIVATE_APPLICATIONS: PrivateApplication[] = [
  {
    id: "a1",
    applicationId: "APP-00910",
    name: "Chioma Okeke",
    email: "chioma.okeke@email.com",
    phone: "+234 80 1122 3344",
    initials: "CO",
    avatarColor: "#0E9384",
    level: "Professional",
    levelDetail: "Professional · portfolio manager",
    experience: "5 years · equities and FX",
    capitalRange: "$25k-$50k",
    capitalRangeDetail: "$25,000-$50,000",
    availability: "Weekends, WAT",
    goals: "Scale a personal book with clearer risk rules and weekly accountability.",
    feeLabel: "$50 paid",
    feeDetail: "$50.00 · paid · non-refundable",
    calendly: "Booked · 02 Dec, 16:00",
    calendlyDetail: "Booked for 02 Dec 2026, 16:00 WAT",
    calendlyTone: "ok",
    applied: "18 Nov",
    appliedDetail: "applied 18 Nov 2026",
    agreedPrice: "1500.00",
    accessLink: "",
    adminNotes: "",
    status: "New",
  },
  {
    id: "a2",
    applicationId: "APP-00914",
    name: "Tunde Bakare",
    email: "tunde.bakare@email.com",
    phone: "+234 70 4455 6677",
    initials: "TB",
    avatarColor: "#1E304C",
    level: "Intermediate",
    levelDetail: "Intermediate · discretionary trader",
    experience: "3 years · indices",
    capitalRange: "$10k-$25k",
    capitalRangeDetail: "$10,000-$25,000",
    availability: "Evenings, WAT",
    goals: "Tighten entries and get structured feedback on trade journals.",
    feeLabel: "$50 paid",
    feeDetail: "$50.00 · paid · non-refundable",
    calendly: "Not booked · reminder sent",
    calendlyDetail: "Not booked · reminder sent",
    calendlyTone: "warn",
    applied: "26 Nov",
    appliedDetail: "applied 26 Nov 2026",
    agreedPrice: "1500.00",
    accessLink: "",
    adminNotes: "",
    status: "New",
  },
  {
    id: "a3",
    applicationId: "APP-00918",
    name: "Amara Nwosu",
    email: "amara.nwosu@email.com",
    phone: "+234 81 9988 7766",
    initials: "AN",
    avatarColor: "#D42620",
    level: "Advanced",
    levelDetail: "Advanced · multi-asset",
    experience: "7 years · FX and commodities",
    capitalRange: "$50k+",
    capitalRangeDetail: "$50,000+",
    availability: "Flexible, GMT",
    goals: "Build a prop-firm ready process with mentor oversight.",
    feeLabel: "$50 paid",
    feeDetail: "$50.00 · paid · non-refundable",
    calendly: "Link sent today",
    calendlyDetail: "Calendly link sent today",
    calendlyTone: "pending",
    applied: "01 Dec",
    appliedDetail: "applied 01 Dec 2026",
    agreedPrice: "1500.00",
    accessLink: "",
    adminNotes: "",
    status: "New",
  },
  {
    id: "a4",
    applicationId: "APP-00912",
    name: "Kwame Asante",
    email: "kwame.asante@gmail.com",
    phone: "+233 24 551 9082",
    initials: "KA",
    avatarColor: "#7A5AF8",
    level: "Professional",
    levelDetail: "Professional · fund analyst",
    experience: "6 years · FX and gold",
    capitalRange: "$25k-$50k",
    capitalRangeDetail: "$25,000-$50,000",
    availability: "Weekday evenings, GMT",
    goals:
      "Build a repeatable, risk-managed process for a personal account and pass a prop-firm evaluation.",
    feeLabel: "$50 paid",
    feeDetail: "$50.00 · paid · non-refundable",
    calendly: "Booked · 02 Dec, 16:00",
    calendlyDetail: "Booked for 02 Dec 2026, 16:00 WAT",
    calendlyTone: "ok",
    applied: "18 Nov",
    appliedDetail: "applied 18 Nov 2026",
    agreedPrice: "1500.00",
    accessLink: "https://chat.whatsapp.com/Glowbe-Private-KA",
    adminNotes: "Strong fit. Agreed weekly 1:1 review plus journal feedback.",
    status: "Booked",
  },
  {
    id: "a5",
    applicationId: "APP-00880",
    name: "James Okoro",
    email: "james.okoro@email.com",
    phone: "+234 90 2211 3344",
    initials: "JO",
    avatarColor: "#2A446B",
    level: "Professional",
    levelDetail: "Professional · swing trader",
    experience: "4 years · FX",
    capitalRange: "$25k-$50k",
    capitalRangeDetail: "$25,000-$50,000",
    availability: "Mornings, WAT",
    goals: "Improve consistency and risk sizing under guidance.",
    feeLabel: "$50 paid",
    feeDetail: "$50.00 · paid · non-refundable",
    calendly: "Booked · 05 Dec, 11:00",
    calendlyDetail: "Booked for 05 Dec 2026, 11:00 WAT",
    calendlyTone: "ok",
    applied: "20 Nov",
    appliedDetail: "applied 20 Nov 2026",
    agreedPrice: "1500.00",
    accessLink: "https://chat.whatsapp.com/Glowbe-Private-JO",
    adminNotes: "",
    status: "Booked",
  },
  {
    id: "a6",
    applicationId: "APP-00840",
    name: "Ngozi Eze",
    email: "ngozi.eze@email.com",
    phone: "+234 80 5566 7788",
    initials: "NE",
    avatarColor: "#0B6B2B",
    level: "Beginner",
    levelDetail: "Beginner · learning path",
    experience: "1 year · FX",
    capitalRange: "$5k-$10k",
    capitalRangeDetail: "$5,000-$10,000",
    availability: "Weekends",
    goals: "Get a structured foundation before increasing size.",
    feeLabel: "$50 paid",
    feeDetail: "$50.00 · paid · non-refundable",
    calendly: "Booked · 10 Nov, 14:30",
    calendlyDetail: "Booked for 10 Nov 2026, 14:30 WAT",
    calendlyTone: "ok",
    applied: "02 Nov",
    appliedDetail: "applied 02 Nov 2026",
    agreedPrice: "990.00",
    accessLink: "https://chat.whatsapp.com/Glowbe-Private-NE",
    adminNotes: "Converted after consultation.",
    status: "Converted",
  },
  {
    id: "a7",
    applicationId: "APP-00810",
    name: "Omar Hassan",
    email: "omar.hassan@email.com",
    phone: "+971 50 123 4567",
    initials: "OH",
    avatarColor: "#DD9316",
    level: "Intermediate",
    levelDetail: "Intermediate · day trader",
    experience: "2 years · indices",
    capitalRange: "$10k-$25k",
    capitalRangeDetail: "$10,000-$25,000",
    availability: "Evenings, GST",
    goals: "Wanted short-term signals only.",
    feeLabel: "$50 paid",
    feeDetail: "$50.00 · paid · non-refundable",
    calendly: "Not booked",
    calendlyDetail: "Not booked",
    calendlyTone: "warn",
    applied: "15 Oct",
    appliedDetail: "applied 15 Oct 2026",
    agreedPrice: "1500.00",
    accessLink: "",
    adminNotes: "Declined. Fit was poor for private mentorship.",
    status: "Declined",
  },
];

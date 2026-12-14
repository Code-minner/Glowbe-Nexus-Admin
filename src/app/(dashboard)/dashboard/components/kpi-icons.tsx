import type { ReactNode } from "react";

type IconProps = { className?: string };

function base(props: IconProps) {
  return {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true as const,
    className: props.className,
  };
}

/** Iconsax Linear: people */
export function PeopleIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M9.16 10.87c-.1-.01-.22-.01-.33 0a4.52 4.52 0 0 1-4.37-4.37C4.34 3.99 6.48 1.75 9 1.75s4.66 2.24 4.54 4.76a4.52 4.52 0 0 1-4.38 4.36Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.41 4c1.94 0 3.5 1.57 3.5 3.5 0 1.87-1.47 3.4-3.31 3.49-.09 0-.18 0-.27-.01"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.16 14.56c-2.42 1.62-2.42 4.26 0 5.87 2.75 1.84 7.26 1.84 10.01 0 2.42-1.62 2.42-4.26 0-5.87-2.74-1.83-7.25-1.83-10.01 0Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.34 20c.72-.15 1.4-.44 1.96-.87 1.56-1.17 1.56-3.1 0-4.27-.55-.42-1.22-.7-1.93-.86"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: chart-2 (customer investments). */
export function Chart2Icon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 18.5c1.1 0 2-.9 2-2v-9c0-1.1-.9-2-2-2s-2 .9-2 2v9a2 2 0 0 0 2 2ZM8.5 18.5c1.1 0 2-.9 2-2V13c0-1.1-.9-2-2-2s-2 .9-2 2v3.5a2 2 0 0 0 2 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: user */
export function UserIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.59 22c0-3.87-3.85-7-8.59-7s-8.59 3.13-8.59 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Customer app `people` (purchases/settings). 3-circle group. */
export function PeopleGroupIcon(props: IconProps) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className={props.className}
    >
      <g
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="8" cy="4.3" r="1.7" />
        <circle cx="4" cy="9.8" r="1.7" />
        <circle cx="12" cy="9.8" r="1.7" />
        <path d="M6 7.4c.5-.4 1.2-.6 2-.6s1.5.2 2 .6M1.8 14c.3-1 1.1-1.6 2.2-1.6s1.9.6 2.2 1.6M9.8 14c.3-1 1.1-1.6 2.2-1.6s1.9.6 2.2 1.6" />
      </g>
    </svg>
  );
}

/** Iconsax Linear: strongbox-2 */
export function StrongboxIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 19h8c2 0 3-1 3-3V8c0-2-1-3-3-3H8C6 5 5 6 5 8v8c0 2 1 3 3 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 9.5h2.48a2.5 2.5 0 0 1 0 5H5M19 9.99h-3M19 14h-3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 12h.1"
        stroke="currentColor"
        strokeWidth="2"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: money-recive (arrow in). Deposits. */
export function MoneyReceiveIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M9.5 13.75c0 .97.75 1.75 1.67 1.75h1.88c.8 0 1.45-.68 1.45-1.53 0-.91-.4-1.24-.99-1.45l-3.01-1.05c-.59-.21-.99-.53-.99-1.45 0-.84.65-1.53 1.45-1.53h1.88c.92 0 1.67.78 1.67 1.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 7.5v9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 3v4h4M22 2l-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: money-send (arrow out). Withdrawals. */
export function MoneySendIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M9.5 13.75c0 .97.75 1.75 1.67 1.75h1.88c.8 0 1.45-.68 1.45-1.53 0-.91-.4-1.24-.99-1.45l-3.01-1.05c-.59-.21-.99-.53-.99-1.45 0-.84.65-1.53 1.45-1.53h1.88c.92 0 1.67.78 1.67 1.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 7.5v9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 6V2h-4M17 7l5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: receipt-text */
export function ReceiptIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M6.73 19.7 7.79 18.72c.46-.43 1.2-.43 1.66 0l1.03.95c.49.45 1.28.45 1.77 0l1.03-.95c.46-.43 1.2-.43 1.66 0l1.06.98c.51.47 1.34.12 1.34-.57V4.98C16.34 3.33 15.5 2.5 13.84 2.5H6.16C4.5 2.5 3.66 3.33 3.66 4.98v14.15c0 .69.83 1.04 1.34.57Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 7.5h4M8.5 10.5h7M8.5 13.5h7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: book-1 (open book). Top products courses. */
export function BookIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M22 16.74V4.67c0-1.2-.98-2.09-2.17-1.99h-.06c-2.1.18-5.29 1.25-7.07 2.37l-.17.11c-.29.18-.77.18-1.06 0l-.25-.15C9.44 3.9 6.26 2.84 4.16 2.67 2.97 2.57 2 3.47 2 4.66v12.08c0 .96.78 1.86 1.74 1.98l.29.04c2.17.29 5.52 1.39 7.44 2.44l.04.02c.27.15.7.15.96 0 1.92-1.06 5.28-2.17 7.46-2.46l.33-.04c.96-.12 1.74-1.02 1.74-1.98ZM12 5.49v15M7.75 8.49H5.5M8.5 11.49h-3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: document-text. */
export function DocumentTextIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M21 7v10c0 3-1.5 5-5 5H8c-3.5 0-5-2-5-5V7c0-3 1.5-5 5-5h8c3.5 0 5 2 5 5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 4.5v2c0 1.1.9 2 2 2h2M8 13h4M8 17h8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: document-download. Shared Download control. */
export function DocumentDownloadIcon(props: IconProps) {
  return (
    <svg {...base(props)} width={16} height={16}>
      <path
        d="M9 11v6l2-2M9 17l-2-2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 10v5c0 5-2 7-7 7H9c-5 0-7-2-7-7V9c0-5 2-7 7-7h5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 10h-4c-3 0-4-1-4-4V2l8 8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Iconsax Linear: export-square. Export CSV. */
export function ExportSquareIcon(props: IconProps) {
  return (
    <svg {...base(props)} width={16} height={16}>
      <path
        d="M13 11 21.2 2.8M22 6.8V2h-4.8M11 2H9C4 2 2 4 2 9v6c0 5 2 7 7 7h6c5 0 7-2 7-7v-2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export type KpiIconName =
  | "people"
  | "chart-2"
  | "user"
  | "people-group"
  | "strongbox"
  | "money-receive"
  | "money-send"
  | "receipt"
  | "book";

export const KPI_ICONS: Record<KpiIconName, (props: IconProps) => ReactNode> = {
  people: PeopleIcon,
  "chart-2": Chart2Icon,
  user: UserIcon,
  "people-group": PeopleGroupIcon,
  strongbox: StrongboxIcon,
  "money-receive": MoneyReceiveIcon,
  "money-send": MoneySendIcon,
  receipt: ReceiptIcon,
  book: BookIcon,
};

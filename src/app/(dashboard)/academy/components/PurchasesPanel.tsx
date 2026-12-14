"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  PAYMENT_STATUS_STYLES,
  PURCHASE_TABS,
  PURCHASES,
  type Purchase,
  type PurchaseType,
} from "./academy-data";
import MarkPurchaseRefundedModal from "./MarkPurchaseRefundedModal";

const PURCHASE_MENU_ACTIONS = [
  "Resend access email",
  "Copy access link",
  "View receipt",
  "View buyer",
  "Mark as comped",
] as const;

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M3.75 7.5C2.925 7.5 2.25 8.175 2.25 9C2.25 9.825 2.925 10.5 3.75 10.5C4.575 10.5 5.25 9.825 5.25 9C5.25 8.175 4.575 7.5 3.75 7.5Z"
        stroke="#344054"
        strokeWidth="1.125"
      />
      <path
        d="M9 7.5C8.175 7.5 7.5 8.175 7.5 9C7.5 9.825 8.175 10.5 9 10.5C9.825 10.5 10.5 9.825 10.5 9C10.5 8.175 9.825 7.5 9 7.5Z"
        stroke="#344054"
        strokeWidth="1.125"
      />
      <path
        d="M14.25 7.5C13.425 7.5 12.75 8.175 12.75 9C12.75 9.825 13.425 10.5 14.25 10.5C15.075 10.5 15.75 9.825 15.75 9C15.75 8.175 15.075 7.5 14.25 7.5Z"
        stroke="#344054"
        strokeWidth="1.125"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="7" r="5.5" stroke="#0E8938" strokeWidth="1.2" />
      <path
        d="m4.5 7 1.75 1.75L9.5 5.5"
        stroke="#0E8938"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WarnIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M7 2.25 12.5 11.5H1.5L7 2.25Z"
        stroke="#DD9316"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M7 6v2.5" stroke="#DD9316" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="7" cy="10.25" r="0.6" fill="#DD9316" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M7 2.25 12.5 11.5H1.5L7 2.25Z"
        stroke="#D42620"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M7 6v2.5" stroke="#D42620" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="7" cy="10.25" r="0.6" fill="#D42620" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="6.5" stroke="#2A446B" strokeWidth="1.2" />
      <path d="M8 7v3.5" stroke="#2A446B" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="8" cy="5.25" r="0.75" fill="#2A446B" />
    </svg>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="relative inline-flex h-10 min-w-[120px] items-center">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full appearance-none rounded-[10px] border border-[#E7E7E7] bg-white py-2 pl-3 pr-8 text-[13px] font-medium text-[#344054] outline-none focus:border-[#2A446B] focus:ring-2 focus:ring-[#2A446B]/15"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-[#667085]">
        <ChevronIcon />
      </span>
    </label>
  );
}

function LinkToneIcon({ tone }: { tone: "ok" | "warn" | "error" }) {
  if (tone === "warn") return <WarnIcon />;
  if (tone === "error") return <ErrorIcon />;
  return <CheckIcon />;
}

export default function PurchasesPanel() {
  const [typeTab, setTypeTab] = useState<PurchaseType>("All");
  const [query, setQuery] = useState("");
  const [product, setProduct] = useState("Product: All");
  const [payment, setPayment] = useState("Payment: All");
  const [link, setLink] = useState("Link: All");
  const [date, setDate] = useState("Date: Last 30 days");
  const [menuId, setMenuId] = useState<string | null>(null);
  const [menuPos, setMenuPos] = useState<{ top: number; right: number } | null>(null);
  const [refundItem, setRefundItem] = useState<Purchase | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PURCHASES.filter((item) => {
      if (typeTab !== "All" && item.type !== typeTab) return false;
      if (!q) return true;
      return (
        item.orderId.toLowerCase().includes(q) ||
        item.buyerName.toLowerCase().includes(q) ||
        item.product.toLowerCase().includes(q)
      );
    });
  }, [typeTab, query, product, payment, link, date]);

  const tabMeta = PURCHASE_TABS.find((t) => t.key === typeTab) ?? PURCHASE_TABS[0];
  const menuItem = menuId ? (PURCHASES.find((row) => row.id === menuId) ?? null) : null;

  useEffect(() => {
    if (!menuId) return;

    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target)) return;
      const trigger = document.querySelector(`[data-purchase-menu="${menuId}"]`);
      if (trigger?.contains(target)) return;
      setMenuId(null);
      setMenuPos(null);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuId(null);
        setMenuPos(null);
      }
    };

    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuId]);

  function openMenu(itemId: string, button: HTMLButtonElement) {
    if (menuId === itemId) {
      setMenuId(null);
      setMenuPos(null);
      return;
    }
    const rect = button.getBoundingClientRect();
    setMenuId(itemId);
    setMenuPos({
      top: rect.bottom + 8,
      right: window.innerWidth - rect.right,
    });
  }

  return (
    <>
    <div className="space-y-4">
      <div className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full bg-[#F9F9F9] p-1">
        {PURCHASE_TABS.map((item) => {
          const active = typeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setTypeTab(item.key);
                setMenuId(null);
                setMenuPos(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[14px] tracking-[-0.28px] transition ${
                active
                  ? "bg-white font-semibold text-black shadow-[0px_1.5px_4px_-1px_rgba(16,25,40,0.07)]"
                  : "font-medium text-[#6C6C6C] hover:text-[#242424]"
              }`}
            >
              {item.label}
              <span
                className={`rounded-full px-1.5 py-px text-[12px] font-medium tracking-[-0.24px] ${
                  active ? "bg-[#EAECF0] text-[#2A446B]" : "bg-[#F9F9F9] text-[#6C6C6C]"
                }`}
              >
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex h-10 w-full max-w-[300px] items-center gap-2 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 text-[#98A2B3] sm:w-[300px]">
          <SearchIcon />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order, buyer or email"
            className="min-w-0 flex-1 bg-transparent text-[13px] text-[#101828] outline-none placeholder:text-[#98A2B3]"
          />
        </label>
        <FilterSelect
          label="Product"
          value={product}
          options={["Product: All", "Product: Courses", "Product: Mentorship"]}
          onChange={setProduct}
        />
        <FilterSelect
          label="Payment"
          value={payment}
          options={["Payment: All", "Payment: Paid", "Payment: Renewal failed", "Payment: Refunded"]}
          onChange={setPayment}
        />
        <FilterSelect
          label="Link"
          value={link}
          options={["Link: All", "Link: Delivered", "Link: Failed", "Link: Revoked"]}
          onChange={setLink}
        />
        <FilterSelect
          label="Date"
          value={date}
          options={["Date: Last 30 days", "Date: Last 7 days", "Date: All time"]}
          onChange={setDate}
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-[#E7E7E7] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-[1100px] w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#F9F9F9] text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
                <th className="px-5 py-3 font-medium">Order</th>
                <th className="px-5 py-3 font-medium">Buyer</th>
                <th className="px-5 py-3 font-medium">Product</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Payment</th>
                <th className="px-5 py-3 font-medium">Link delivery</th>
                <th className="px-5 py-3 font-medium">Expires</th>
                <th className="px-5 py-3 font-medium">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-[#E7E7E7] bg-white hover:bg-[#F9FAFB]"
                >
                  <td className="px-5 py-3">
                    <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-black">
                      {item.orderId}
                    </p>
                    <p className="mt-0.5 font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                      {item.orderedAt}
                    </p>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="flex size-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold text-white"
                        style={{ backgroundColor: item.avatarColor }}
                      >
                        {item.initials}
                      </span>
                      <span className="font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                        {item.buyerName}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                      {item.product}
                    </p>
                    <p className="mt-0.5 font-dm text-[12px] tracking-[-0.24px] text-[#6C6C6C]">
                      {item.productMeta}
                    </p>
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {item.amount}
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-0.5 text-[14px] ${PAYMENT_STATUS_STYLES[item.payment]}`}
                    >
                      {item.payment}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <LinkToneIcon tone={item.linkTone} />
                      <span className="font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                        {item.linkDelivery}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                    {item.expires}
                  </td>
                  <td className="px-5 py-3">
                    <button
                      type="button"
                      data-purchase-menu={item.id}
                      aria-label={`Actions for ${item.orderId}`}
                      aria-expanded={menuId === item.id}
                      onClick={(e) => openMenu(item.id, e.currentTarget)}
                      className="inline-flex items-center justify-center text-[#344054] hover:opacity-70"
                    >
                      <MoreIcon />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-10 text-center font-dm text-[14px] text-[#6C6C6C]"
                  >
                    No purchases match these filters.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#E7E7E7] px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-dm text-[13px] text-[#6C6C6C]">
            {filtered.length === 0
              ? `Showing 0 of ${tabMeta.count} ${tabMeta.noun}`
              : `Showing 1–${filtered.length} of ${tabMeta.count} ${tabMeta.noun}`}
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-lg border border-[#D0D5DD] px-3 text-[13px] font-medium text-[#344054] hover:bg-[#F9FAFB]"
            >
              Previous
            </button>
            <button
              type="button"
              className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg bg-[#17253B] px-2.5 text-[13px] font-medium text-white"
            >
              1
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-lg border border-[#D0D5DD] px-3 text-[13px] font-medium text-[#344054] hover:bg-[#F9FAFB]"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-[10px] border border-[#E7E7E7] bg-[#F5F7FA] px-4 py-3">
        <span className="mt-0.5 shrink-0">
          <InfoIcon />
        </span>
        <p className="font-dm text-[13px] leading-5 tracking-[-0.26px] text-[#344054]">
          Changing a product&apos;s access URL in Catalogue updates it for every existing purchase.
          Refunds are processed in the gateway first, then marked here; the access link is then
          revoked.
        </p>
      </div>
    </div>
    {menuItem && menuPos
      ? createPortal(
          <div
            ref={menuRef}
            style={{ top: menuPos.top, right: menuPos.right }}
            className="fixed z-[130] w-48 overflow-hidden rounded-lg border border-[#E7E7E7] bg-white py-1 shadow-[0px_8px_24px_-8px_rgba(16,25,40,0.18)]"
          >
            {PURCHASE_MENU_ACTIONS.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  setMenuId(null);
                  setMenuPos(null);
                }}
                className="block w-full px-3.5 py-2 text-left font-dm text-[13px] tracking-[-0.26px] text-[#242424] hover:bg-[#F9F9F9]"
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuId(null);
                setMenuPos(null);
                setRefundItem(menuItem);
              }}
              className="block w-full px-3.5 py-2 text-left font-dm text-[13px] tracking-[-0.26px] text-[#D42620] hover:bg-[#FEF3F2]"
            >
              Mark as refunded
            </button>
          </div>,
          document.body,
        )
      : null}
    {refundItem ? (
      <MarkPurchaseRefundedModal
        item={refundItem}
        onClose={() => setRefundItem(null)}
        onConfirm={() => setRefundItem(null)}
      />
    ) : null}
    </>
  );
}

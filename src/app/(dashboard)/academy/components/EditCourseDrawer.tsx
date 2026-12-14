"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  COURSE_LEVEL_OPTIONS,
  type Course,
  type CourseLevel,
  type PriceOption,
} from "./academy-data";

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M5 5l10 10M15 5 5 15"
        stroke="#242424"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="m4.5 6.75 4.5 4.5 4.5-4.5"
        stroke="#242424"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GalleryIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M3.75 14.25h10.5A1.5 1.5 0 0 0 15.75 12.75v-7.5A1.5 1.5 0 0 0 14.25 3.75H3.75A1.5 1.5 0 0 0 2.25 5.25v7.5a1.5 1.5 0 0 0 1.5 1.5Z"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="m2.75 12.5 3.2-3.2a1 1 0 0 1 1.4 0l1.9 1.9 2.1-2.1a1 1 0 0 1 1.4 0l2.5 2.5"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6.25" cy="7" r="1" fill="#344054" />
    </svg>
  );
}

function LinkIcon({ tone = "muted" }: { tone?: "muted" | "error" }) {
  const color = tone === "error" ? "#D42620" : "#667085";
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M5.5 7.5a3 3 0 0 0 4.24.1l1.5-1.5a3 3 0 0 0-4.24-4.24L6.25 2.6"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 6.5a3 3 0 0 0-4.24-.1l-1.5 1.5a3 3 0 0 0 4.24 4.24L7.75 11.4"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <circle cx="9" cy="9" r="7" stroke="#2A446B" strokeWidth="1.2" />
      <path d="M9 8v4" stroke="#2A446B" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="9" cy="6" r="0.8" fill="#2A446B" />
    </svg>
  );
}

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
      {children}
    </p>
  );
}

function Toggle({
  on,
  onChange,
}: {
  on: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
        on ? "bg-[#2A446B]" : "bg-[#D0D0D0]"
      }`}
    >
      <span
        className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-[left]"
        style={{ left: on ? "18px" : "2px" }}
      />
    </button>
  );
}

type EditablePrice = {
  label: string;
  usd: string;
  ngn: string;
  accessUrl: string;
  ngnFixed?: boolean;
};

function toEditablePrices(prices: PriceOption[]): EditablePrice[] {
  return prices.map((price) => ({
    label: price.label,
    usd: price.usd.replace(/^\$/, ""),
    ngn: price.ngn,
    accessUrl: price.accessUrl,
    ngnFixed: price.ngnFixed,
  }));
}

export default function EditCourseDrawer({
  course,
  published,
  onClose,
  onSave,
}: {
  course: Course;
  published: boolean;
  onClose: () => void;
  onSave: (next: { published: boolean }) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [title, setTitle] = useState(course.name);
  const [level, setLevel] = useState<CourseLevel>(course.level);
  const [description, setDescription] = useState(course.description);
  const [prices, setPrices] = useState(() => toEditablePrices(course.prices));
  const [isPublished, setIsPublished] = useState(published);

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[120] flex justify-end">
      <button
        type="button"
        aria-label="Close edit course drawer"
        className="absolute inset-0 bg-[#121D2D]/55"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-course-title"
        className="relative z-10 flex h-full w-full max-w-[600px] flex-col overflow-hidden bg-white shadow-[0px_24px_32px_-4px_rgba(16,25,40,0.08),0px_8px_8px_-4px_rgba(16,25,40,0.03)] sm:my-3 sm:mr-3 sm:h-[calc(100%-24px)] sm:rounded-2xl"
      >
        <div className="flex items-start gap-3 px-6 pt-6">
          <div className="min-w-0 flex-1">
            <h2
              id="edit-course-title"
              className="font-dm text-[20px] font-semibold leading-7 tracking-[-0.4px] text-black"
            >
              Edit {course.name}
            </h2>
            <p className="mt-1 font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
              {course.courseNumber} · slug: {course.slug}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F9F9F9]"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-[18px] overflow-y-auto px-6 py-[18px]">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <FieldLabel>Title</FieldLabel>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-11 w-full rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
              />
            </label>
            <label className="relative flex flex-col gap-2">
              <FieldLabel>Level</FieldLabel>
              <div className="relative">
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as CourseLevel)}
                  className="h-11 w-full appearance-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 pr-10 font-dm text-[16px] tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
                >
                  {COURSE_LEVEL_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
                  <ChevronIcon />
                </span>
              </div>
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <FieldLabel>Short description</FieldLabel>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="min-h-[72px] w-full resize-none rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 py-3 font-dm text-[16px] leading-6 tracking-[-0.32px] text-[#242424] outline-none focus:border-[#2A446B]"
            />
          </label>

          <div className="flex items-center gap-3 rounded-[10px] border border-[#E7E7E7] bg-white px-3.5 py-3">
            <span className="inline-flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-[#F2F4F7]">
              <GalleryIcon />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                {course.thumbnailName}
              </p>
              <p className="mt-0.5 font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">
                {course.thumbnailMeta}
              </p>
            </div>
            <button
              type="button"
              className="shrink-0 font-dm text-[14px] font-medium tracking-[-0.28px] text-[#2A446B] hover:underline"
            >
              Replace
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-dm text-[14px] font-semibold tracking-[-0.28px] text-black">
              Prices &amp; access links
            </p>
            <div className="overflow-hidden rounded-[10px] border border-[#E7E7E7]">
              <div className="grid grid-cols-[90px_70px_110px_minmax(0,1fr)] gap-2 bg-[#F9F9F9] px-3 py-2.5">
                <p className="font-dm text-[13px] font-medium tracking-[-0.26px] text-[#6C6C6C]">
                  Plan
                </p>
                <p className="font-dm text-[13px] font-medium tracking-[-0.26px] text-[#6C6C6C]">
                  USD
                </p>
                <p className="font-dm text-[13px] font-medium tracking-[-0.26px] text-[#6C6C6C]">
                  NGN
                </p>
                <p className="font-dm text-[13px] font-medium tracking-[-0.26px] text-[#6C6C6C]">
                  Access URL (Drive / playlist)
                </p>
              </div>
              {prices.map((price, index) => {
                const missingUrl = price.accessUrl.trim().length === 0;
                return (
                  <div
                    key={price.label}
                    className="grid grid-cols-[90px_70px_110px_minmax(0,1fr)] items-center gap-2 border-t border-[#E7E7E7] px-3 py-2.5"
                  >
                    <p className="font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                      {price.label}
                    </p>
                    <div className="flex items-center gap-0.5">
                      <span className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                        $
                      </span>
                      <input
                        value={price.usd}
                        onChange={(e) => {
                          const next = e.target.value.replace(/[^\d.]/g, "");
                          setPrices((prev) =>
                            prev.map((row, i) =>
                              i === index ? { ...row, usd: next } : row,
                            ),
                          );
                        }}
                        className="w-full min-w-0 bg-transparent font-dm text-[14px] tracking-[-0.28px] text-[#242424] outline-none"
                      />
                    </div>
                    <p className="truncate font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">
                      {price.ngn}
                    </p>
                    <label
                      className={`flex h-[38px] min-w-0 items-center gap-2 rounded-lg border px-2.5 ${
                        missingUrl
                          ? "border-[#F04438] bg-[#FEF3F2]"
                          : "border-[#E7E7E7] bg-white"
                      }`}
                    >
                      <LinkIcon tone={missingUrl ? "error" : "muted"} />
                      <input
                        value={price.accessUrl}
                        onChange={(e) => {
                          const next = e.target.value;
                          setPrices((prev) =>
                            prev.map((row, i) =>
                              i === index ? { ...row, accessUrl: next } : row,
                            ),
                          );
                        }}
                        placeholder="Add a link to start selling"
                        className={`min-w-0 flex-1 bg-transparent font-dm text-[13px] tracking-[-0.26px] outline-none placeholder:text-[#D42620] ${
                          missingUrl ? "text-[#D42620]" : "text-[#242424]"
                        }`}
                      />
                    </label>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[#E7E7E7] px-4 py-3.5">
            <div className="min-w-0">
              <p className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
                Published
              </p>
              <p className="mt-0.5 font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">
                Visible on the Academy and sellable
              </p>
            </div>
            <Toggle on={isPublished} onChange={setIsPublished} />
          </div>

          <div className="flex items-start gap-2.5 rounded-[10px] border border-[#E7E7E7] bg-[#F5F7FA] px-3.5 py-3">
            <span className="mt-0.5 shrink-0">
              <InfoIcon />
            </span>
            <p className="font-dm text-[13px] leading-5 tracking-[-0.26px] text-[#344054]">
              Updating a link changes it for everyone who already bought this option. Use
              &apos;Resend email&apos; on Purchases to notify buyers.
            </p>
          </div>
        </div>

        <div className="flex gap-3 px-6 pb-6 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 flex-1 items-center justify-center rounded-lg border border-[#E7E7E7] bg-white font-dm text-[16px] font-medium tracking-[-0.32px] text-black hover:bg-[#F9F9F9]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onSave({ published: isPublished });
              onClose();
            }}
            className="flex h-12 flex-1 items-center justify-center rounded-lg bg-[#2A446B] font-dm text-[16px] font-medium tracking-[-0.32px] text-white hover:bg-[#243c5e]"
          >
            Save changes
          </button>
        </div>
      </aside>
    </div>,
    document.body,
  );
}

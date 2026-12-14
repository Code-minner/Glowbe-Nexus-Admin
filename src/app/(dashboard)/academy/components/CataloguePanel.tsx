"use client";

import { useState } from "react";
import { BookIcon } from "@/app/(dashboard)/dashboard/components/kpi-icons";
import { UsersIcon } from "@/components/icons";
import { COURSES, MENTORSHIP_TIERS, type Course, type MentorshipTier } from "./academy-data";
import EditCourseDrawer from "./EditCourseDrawer";
import EditMentorshipDrawer from "./EditMentorshipDrawer";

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

function LinkIcon({ tone = "ok" }: { tone?: "ok" | "error" }) {
  const color = tone === "error" ? "#D42620" : "#0E8938";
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

function WarningTriangle() {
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

function PencilIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path
        d="M8.5 2.75 11.25 5.5M2.5 11.5l.75-2.75L9.6 2.4a1.06 1.06 0 0 1 1.5 0l.5.5a1.06 1.06 0 0 1 0 1.5L5.25 10.75 2.5 11.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CrownIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M3 12.75 4.5 5.25 7.5 8.25 9 4.5l1.5 3.75 3-3 1.5 7.5H3Z"
        stroke="#344054"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M3.5 14.25h11" stroke="#344054" strokeWidth="1.2" strokeLinecap="round" />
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

function CourseCard({
  course,
  published,
  onToggle,
  onEdit,
}: {
  course: Course;
  published: boolean;
  onToggle: (next: boolean) => void;
  onEdit: () => void;
}) {
  return (
    <article className="rounded-xl border border-[#E7E7E7] bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="inline-flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-[#F2F4F7] text-[#344054]">
            <BookIcon />
          </span>
          <div className="min-w-0">
            <h3 className="font-dm text-[16px] font-semibold tracking-[-0.32px] text-black">
              {course.name}
            </h3>
            <p className="mt-0.5 font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">
              {course.meta}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">
              {published ? "Published" : "Draft"}
            </span>
            <Toggle on={published} onChange={onToggle} />
          </div>
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E7E7E7] bg-white px-3 font-dm text-[14px] font-medium tracking-[-0.28px] text-black hover:bg-[#F9F9F9]"
          >
            <PencilIcon />
            Edit
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {course.prices.map((price) => (
          <div
            key={price.label}
            className={`rounded-[10px] border p-3 ${
              price.accessUrlSet
                ? "border-[#E7E7E7] bg-[#F9F9F9]"
                : "border-[#FECACA] bg-[#FEF3F2]"
            }`}
          >
            <p className="font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">{price.label}</p>
            <p className="mt-1 font-dm text-[16px] font-semibold tracking-[-0.32px] text-black">
              {price.usd}
            </p>
            <p className="mt-1 font-dm text-[13px] tracking-[-0.26px] text-[#6C6C6C]">{price.ngn}</p>
            <div className="mt-3 flex items-center gap-1.5">
              {price.accessUrlSet ? <LinkIcon /> : <WarningTriangle />}
              <span
                className={`font-dm text-[12px] tracking-[-0.24px] ${
                  price.accessUrlSet ? "text-[#0E8938]" : "text-[#D42620]"
                }`}
              >
                {price.accessUrlSet ? "Access URL set" : "No access URL · not for sale"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function MentorshipCard({
  tier,
  enabled,
  onToggle,
  onEdit,
}: {
  tier: MentorshipTier;
  enabled: boolean;
  onToggle: (next: boolean) => void;
  onEdit: () => void;
}) {
  return (
    <article className="flex flex-col gap-5 rounded-xl border border-[#E7E7E7] bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex size-[38px] shrink-0 items-center justify-center rounded-[10px] bg-[#F2F4F7] text-[#344054]">
            {tier.icon === "crown" ? <CrownIcon /> : <UsersIcon size={18} />}
          </span>
          <h3 className="font-dm text-[16px] font-semibold tracking-[-0.32px] text-black">
            {tier.name}
          </h3>
        </div>
        <Toggle on={enabled} onChange={onToggle} />
      </div>

      <p className="font-dm text-[28px] font-semibold tracking-[-0.56px] text-black">{tier.price}</p>

      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <span className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">Billing</span>
          <span className="max-w-[60%] text-right font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
            {tier.billing}
          </span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-dm text-[14px] tracking-[-0.28px] text-[#6C6C6C]">Members</span>
          <span className="font-dm text-[14px] font-medium tracking-[-0.28px] text-[#242424]">
            {tier.members}
          </span>
        </div>
      </div>

      <div className="rounded-[10px] border border-[#E7E7E7] bg-[#F9F9F9] px-3 py-2.5">
        <p className="truncate font-dm text-[13px] tracking-[-0.26px] text-[#344054]">{tier.link}</p>
      </div>

      <button
        type="button"
        onClick={onEdit}
        className="mt-auto inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-[#E7E7E7] bg-white font-dm text-[14px] font-medium tracking-[-0.28px] text-black hover:bg-[#F9F9F9]"
      >
        <PencilIcon />
        Edit tier
      </button>
    </article>
  );
}

export default function CataloguePanel({
  catalogueKind,
}: {
  catalogueKind: "courses" | "mentorship";
}) {
  const [publishedMap, setPublishedMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(COURSES.map((c) => [c.id, c.published])),
  );
  const [enabledMap, setEnabledMap] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(MENTORSHIP_TIERS.map((t) => [t.id, t.enabled])),
  );
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);
  const [editingTierId, setEditingTierId] = useState<string | null>(null);

  const editingCourse = editingCourseId
    ? (COURSES.find((course) => course.id === editingCourseId) ?? null)
    : null;
  const editingTier = editingTierId
    ? (MENTORSHIP_TIERS.find((tier) => tier.id === editingTierId) ?? null)
    : null;

  if (catalogueKind === "mentorship") {
    return (
      <>
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
            {MENTORSHIP_TIERS.map((tier) => (
              <MentorshipCard
                key={tier.id}
                tier={tier}
                enabled={enabledMap[tier.id] ?? tier.enabled}
                onToggle={(next) =>
                  setEnabledMap((prev) => ({ ...prev, [tier.id]: next }))
                }
                onEdit={() => setEditingTierId(tier.id)}
              />
            ))}
          </div>
        </div>
        {editingTier ? (
          <EditMentorshipDrawer
            tier={editingTier}
            enabled={enabledMap[editingTier.id] ?? editingTier.enabled}
            onClose={() => setEditingTierId(null)}
            onSave={({ enabled }) =>
              setEnabledMap((prev) => ({ ...prev, [editingTier.id]: enabled }))
            }
          />
        ) : null}
      </>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {COURSES.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            published={publishedMap[course.id] ?? course.published}
            onToggle={(next) =>
              setPublishedMap((prev) => ({ ...prev, [course.id]: next }))
            }
            onEdit={() => setEditingCourseId(course.id)}
          />
        ))}

        <div className="flex items-start gap-2.5 rounded-[10px] border border-[#E7E7E7] bg-[#F5F7FA] px-4 py-3">
          <span className="mt-0.5 shrink-0">
            <InfoIcon />
          </span>
          <p className="font-dm text-[13px] leading-5 tracking-[-0.26px] text-[#344054]">
            NGN one-time prices are fixed. Other prices are set in USD and shown in NGN at the live
            rate (approximate). A price option can&apos;t be sold until its access URL is set.
          </p>
        </div>
      </div>
      {editingCourse ? (
        <EditCourseDrawer
          course={editingCourse}
          published={publishedMap[editingCourse.id] ?? editingCourse.published}
          onClose={() => setEditingCourseId(null)}
          onSave={({ published }) =>
            setPublishedMap((prev) => ({ ...prev, [editingCourse.id]: published }))
          }
        />
      ) : null}
    </>
  );
}

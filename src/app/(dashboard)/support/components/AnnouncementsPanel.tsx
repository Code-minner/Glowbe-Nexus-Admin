"use client";

import { ANNOUNCEMENTS } from "./support-data";

const STATUS_STYLES = {
  Draft: "bg-[#F9F9F9] text-[#6C6C6C]",
  Scheduled: "bg-[#FEF6E8] text-[#AD7311]",
  Sent: "bg-[#E7F6EC] text-[#0E8938]",
} as const;

export default function AnnouncementsPanel() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E7E7E7] bg-white">
      <div className="overflow-x-auto">
        <table className="min-w-[720px] w-full border-collapse text-left">
          <thead>
            <tr className="bg-[#F9F9F9] text-[14px] font-medium tracking-[-0.28px] text-[#6C6C6C]">
              <th className="px-5 py-3 font-medium">Announcement</th>
              <th className="px-5 py-3 font-medium">Audience</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Updated</th>
            </tr>
          </thead>
          <tbody>
            {ANNOUNCEMENTS.map((item) => (
              <tr key={item.id} className="border-t border-[#E7E7E7] bg-white hover:bg-[#F9FAFB]">
                <td className="px-5 py-3.5 font-dm text-[14px] font-medium tracking-[-0.28px] text-black">
                  {item.title}
                </td>
                <td className="px-5 py-3.5 font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                  {item.audience}
                </td>
                <td className="px-5 py-3.5">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-medium tracking-[-0.24px] ${STATUS_STYLES[item.status]}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap font-dm text-[14px] tracking-[-0.28px] text-[#242424]">
                  {item.updated}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

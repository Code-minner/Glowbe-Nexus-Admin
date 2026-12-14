import { ACTIVITY } from "./dashboard-data";

export default function RecentActivity() {
  return (
    <section className="rounded-2xl border border-[#EAECF0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <h2 className="pb-4 text-[16px] font-semibold text-[#101828]">Recent admin activity</h2>

      <ul className="border-t border-[#EAECF0]">
        {ACTIVITY.map((item) => (
          <li key={item.id} className="border-b border-[#EAECF0] py-3.5 last:border-b-0">
            <p className="text-[13px] leading-5 text-[#344054]">
              <span className="font-semibold text-[#101828]">{item.who}</span> {item.action}
            </p>
            <p className="mt-1 text-[12px] text-[#98A2B3]">{item.when}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

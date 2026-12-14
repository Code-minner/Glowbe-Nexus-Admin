import { BookIcon, PeopleGroupIcon } from "./kpi-icons";
import { TOP_PRODUCTS } from "./reports-data";

const ICONS = {
  "people-group": PeopleGroupIcon,
  book: BookIcon,
} as const;

export default function TopProducts() {
  return (
    <section className="rounded-2xl border border-[#EAECF0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <h2 className="text-[16px] font-semibold text-[#101828]">Top products · Q4</h2>

      <ul className="mt-1">
        {TOP_PRODUCTS.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <li
              key={item.name}
              className="flex items-center gap-3 border-b border-[#F2F4F7] py-3.5 last:border-b-0"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] text-[#344054]">
                <Icon />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-semibold text-[#101828]">{item.name}</p>
                <p className="mt-0.5 text-[12px] text-[#667085]">{item.meta}</p>
              </div>
              <p className="shrink-0 text-[14px] font-semibold text-[#101828]">{item.amount}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

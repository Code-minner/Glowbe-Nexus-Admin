import { DocumentDownloadIcon, DocumentTextIcon } from "./kpi-icons";
import { SCHEDULED_EXPORTS } from "./reports-data";

export default function ScheduledExports() {
  return (
    <section className="rounded-2xl border border-[#EAECF0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <h2 className="pb-4 text-[16px] font-semibold text-[#101828]">Scheduled exports</h2>

      <ul className="border-t border-[#EAECF0]">
        {SCHEDULED_EXPORTS.map((item) => (
          <li
            key={item.id}
            className="flex flex-col gap-3 border-b border-[#EAECF0] py-4 last:border-b-0 sm:flex-row sm:items-center sm:gap-4"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] text-[#344054]">
                <DocumentTextIcon />
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-[#101828]">{item.name}</p>
                <p className="mt-0.5 text-[12px] text-[#667085]">{item.cadence}</p>
              </div>
            </div>

            <p className="truncate text-[13px] text-[#667085] sm:w-[220px] sm:shrink-0 sm:text-right">
              {item.email}
            </p>

            <button
              type="button"
              className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#D0D5DD] bg-white px-3.5 text-[13px] font-medium text-[#344054] hover:bg-[#F9FAFB]"
            >
              <DocumentDownloadIcon />
              Download
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

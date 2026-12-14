import ReportsKpiGrid from "./ReportsKpiGrid";
import RevenueByProduct from "./RevenueByProduct";
import TopProducts from "./TopProducts";
import ScheduledExports from "./ScheduledExports";

export default function ReportsHome() {
  return (
    <div className="space-y-5">
      <ReportsKpiGrid />

      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <RevenueByProduct />
        <TopProducts />
      </div>

      <ScheduledExports />
    </div>
  );
}

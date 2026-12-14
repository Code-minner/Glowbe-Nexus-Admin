"use client";

import { useState } from "react";
import DashboardTop, { type Range, type Tab } from "./DashboardTop";
import KpiGrid from "./KpiGrid";
import NeedsAttention from "./NeedsAttention";
import DepositsChart from "./DepositsChart";
import PortfolioDistribution from "./PortfolioDistribution";
import FxRateCard from "./FxRateCard";
import RecentActivity from "./RecentActivity";
import ReportsHome from "./ReportsHome";

export default function DashboardHome() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [range, setRange] = useState<Range>("30 days");

  return (
    <div className="space-y-6">
      <DashboardTop
        tab={tab}
        range={range}
        onTabChange={(next) => {
          setTab(next);
          setRange(next === "Reports" ? "Quarter" : "30 days");
        }}
        onRangeChange={setRange}
      />

      {tab === "Overview" ? (
        <>
          <KpiGrid />

          <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.2fr)]">
            <NeedsAttention />
            <DepositsChart />
          </div>

          <div className="grid min-w-0 gap-5 lg:grid-cols-3">
            <PortfolioDistribution />
            <FxRateCard />
            <RecentActivity />
          </div>
        </>
      ) : (
        <ReportsHome />
      )}
    </div>
  );
}

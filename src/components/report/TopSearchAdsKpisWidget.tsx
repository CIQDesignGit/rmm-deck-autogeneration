import { MetricCards } from "@/components/report/MetricCards";
import { WidgetShell } from "@/components/report/WidgetShell";
import { SEARCH_ADS_KPIS } from "@/data/report-home";

export function TopSearchAdsKpisWidget() {
  return (
    <WidgetShell title="Top Search Ads KPIs" entityLabel="Keywords">
      <div className="p-3">
        <MetricCards
          metrics={SEARCH_ADS_KPIS}
          showAdd={false}
          showSectionLabel={false}
          columnsClassName="grid-cols-2 md:grid-cols-3"
        />
      </div>
    </WidgetShell>
  );
}

import { WidgetShell } from "@/components/report/WidgetShell";
import { CategoryCards } from "@/components/report/CategoryCards";
import { MetricCards } from "@/components/report/MetricCards";
import { TrendChart } from "@/components/report/TrendChart";

export function YtdOpsByCategoryWidget() {
  return (
    <WidgetShell title="YTD OPS By Category">
      <div className="space-y-3 p-3">
        <MetricCards />
        <CategoryCards />
        <TrendChart />
      </div>
    </WidgetShell>
  );
}

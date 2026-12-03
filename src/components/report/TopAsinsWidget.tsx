import { ChevronRight } from "lucide-react";
import { MetricValueCell } from "@/components/report/ChangeValue";
import { PaginationBar, WidgetShell } from "@/components/report/WidgetShell";
import { TOP_ASINS_ROWS } from "@/data/report-home";

export function TopAsinsWidget() {
  return (
    <WidgetShell
      title="Top ASINs"
      dateLabel="Jul 06, 2025 - Jul 04, 2026"
      compareLabel="vs. Jul 06, 2024 - Jul 04, 2025"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left text-xs font-medium text-ink-tertiary">
              <th className="px-3 py-2 font-medium">
                Category &gt; Brand &gt; SKU
              </th>
              <th className="px-3 py-2 text-right font-medium">
                OPS <span aria-hidden>↓</span>
              </th>
              <th className="px-3 py-2 text-right font-medium">
                Average Selling Price
              </th>
              <th className="px-3 py-2 text-right font-medium">Units Ordered</th>
              <th className="px-3 py-2 text-right font-medium">
                Shipped Revenue
              </th>
              <th className="px-3 py-2 text-right font-medium">Units Shipped</th>
              <th className="px-3 py-2 text-right font-medium">
                Average Selling Price (Core)
              </th>
            </tr>
          </thead>
          <tbody>
            {TOP_ASINS_ROWS.map((row) => (
              <tr
                key={row.label}
                className="border-t border-slate-200 hover:bg-slate-50"
              >
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-ink-tertiary" />
                    <span
                      className={[
                        "capitalize text-ink-primary",
                        row.bold ? "font-semibold" : "",
                      ].join(" ")}
                    >
                      {row.label}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-2.5">
                  <MetricValueCell
                    value={row.ops.value}
                    change={row.ops.change}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <MetricValueCell
                    value={row.asp.value}
                    change={row.asp.change}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <MetricValueCell
                    value={row.unitsOrdered.value}
                    change={row.unitsOrdered.change}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <MetricValueCell
                    value={row.shippedRevenue.value}
                    change={row.shippedRevenue.change}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <MetricValueCell
                    value={row.unitsShipped.value}
                    change={row.unitsShipped.change}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <MetricValueCell
                    value={row.aspCore.value}
                    change={row.aspCore.change}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <PaginationBar rangeLabel="1 - 6 / 6" pages={[1]} />
    </WidgetShell>
  );
}

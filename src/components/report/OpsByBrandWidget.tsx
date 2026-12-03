import { ChevronRight } from "lucide-react";
import { MetricValueCell } from "@/components/report/ChangeValue";
import { PaginationBar, WidgetShell } from "@/components/report/WidgetShell";
import { OPS_BY_BRAND_ROWS } from "@/data/report-home";

export function OpsByBrandWidget() {
  return (
    <WidgetShell title="OPS By Brand">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left text-xs font-medium text-ink-tertiary">
              <th className="px-3 py-2 font-medium">Brand &gt; SKU</th>
              <th className="px-3 py-2 text-right font-medium">
                OPS <span aria-hidden>↓</span>
              </th>
              <th className="px-3 py-2 text-right font-medium">
                Average Selling Price
              </th>
              <th className="px-3 py-2 text-right font-medium">PO Fill Rate</th>
            </tr>
          </thead>
          <tbody>
            {OPS_BY_BRAND_ROWS.map((row) => (
              <tr
                key={row.brand}
                className="border-t border-slate-200 hover:bg-slate-50"
              >
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-ink-tertiary" />
                    <span className="capitalize text-ink-primary">
                      {row.brand}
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
                    value={row.poFillRate.value}
                    change={row.poFillRate.change}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <PaginationBar rangeLabel="1 - 10 / 24" pages={[1, 2, 3]} />
    </WidgetShell>
  );
}

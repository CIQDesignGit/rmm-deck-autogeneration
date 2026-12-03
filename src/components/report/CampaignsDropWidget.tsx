import { Plus, X } from "lucide-react";
import { MetricValueCell } from "@/components/report/ChangeValue";
import { PaginationBar, WidgetShell } from "@/components/report/WidgetShell";
import { CAMPAIGN_DROP_ROWS } from "@/data/report-home";

export function CampaignsDropWidget() {
  return (
    <WidgetShell
      title="Campaigns With Drop In Ad Spend"
      filterCount={1}
      filterMode="hide"
      entityLabel="Keywords"
    >
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 px-3 py-2">
        <button
          type="button"
          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 px-2.5 text-xs text-ink-secondary"
        >
          <Plus className="h-3.5 w-3.5" />
          Add filter
        </button>
        <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1.5 text-xs text-ink-secondary">
          Ad Spend &gt; 100
          <button type="button" aria-label="Remove filter">
            <X className="h-3.5 w-3.5" />
          </button>
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-left text-xs font-medium text-ink-tertiary">
              <th className="px-3 py-2 font-medium">Campaign</th>
              <th className="px-3 py-2 text-right font-medium">Ad Spend</th>
              <th className="px-3 py-2 text-right font-medium">ROAS</th>
              <th className="px-3 py-2 text-right font-medium">iROAS</th>
            </tr>
          </thead>
          <tbody>
            {CAMPAIGN_DROP_ROWS.map((row) => (
              <tr
                key={row.campaign}
                className="border-t border-slate-200 hover:bg-slate-50"
              >
                <td className="px-3 py-2.5">
                  <span
                    className={[
                      "text-ink-primary",
                      row.bold ? "font-semibold" : "",
                    ].join(" ")}
                  >
                    {row.campaign}
                  </span>
                </td>
                <td className="px-3 py-2.5">
                  <MetricValueCell
                    value={row.adSpend.value}
                    change={row.adSpend.change}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <MetricValueCell
                    value={row.roas.value}
                    change={row.roas.change}
                  />
                </td>
                <td className="px-3 py-2.5">
                  <MetricValueCell
                    value={row.iroas.value}
                    change={row.iroas.change}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <PaginationBar
        rangeLabel="1 - 10 / 198"
        pages={[1, 2, "ellipsis", 20]}
      />
    </WidgetShell>
  );
}

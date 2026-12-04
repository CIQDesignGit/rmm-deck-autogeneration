import Link from "next/link";
import { Button } from "@ciq-dev/ciq-design-system";
import {
  CalendarDays,
  ChevronDown,
  CloudCheck,
  Pencil,
  Plus,
} from "lucide-react";
import { CampaignsDropWidget } from "@/components/report/CampaignsDropWidget";
import { OpsByBrandWidget } from "@/components/report/OpsByBrandWidget";
import { TopAsinsWidget } from "@/components/report/TopAsinsWidget";
import { TopSearchAdsKpisWidget } from "@/components/report/TopSearchAdsKpisWidget";
import { YtdOpsByCategoryWidget } from "@/components/report/YtdOpsByCategoryWidget";

export function ReportWorkbench() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-slate-100">
      <div className="shrink-0 border-b border-slate-200 bg-white px-4 py-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <h1 className="truncate text-base font-semibold tracking-tight text-ink-primary">
              WBR - Amazon Core YTD Tren...
            </h1>
            <button
              type="button"
              aria-label="Edit report title"
              className="rounded-md p-1 text-ink-tertiary hover:bg-slate-100 hover:text-ink-secondary"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs text-ink-tertiary">
              <CloudCheck className="h-3.5 w-3.5 text-success-600" />
              Changes Saved
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button variant="outline" size="sm" className="h-8 gap-1.5">
              <Plus className="h-4 w-4" />
              Add
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="h-8 border-brand-200 text-brand-700 hover:bg-brand-50"
            >
              Takeaways
            </Button>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-8 border-brand-200 text-brand-700 hover:bg-brand-50"
            >
              <Link href="/auto-deck/setup">Presentation</Link>
            </Button>
            <button
              type="button"
              className="inline-flex h-8 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm text-ink-secondary"
            >
              <CalendarDays className="h-4 w-4 text-ink-tertiary" />
              Jan 01, 2026 - Dec 01, 2026
              <span className="text-ink-tertiary">vs previous year</span>
              <ChevronDown className="h-4 w-4 text-ink-tertiary" />
            </button>
          </div>
        </div>

        <div className="mt-2">
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 text-ink-secondary"
          >
            <Plus className="h-4 w-4" />
            Add filter
          </Button>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-auto p-3">
        <YtdOpsByCategoryWidget />
        <OpsByBrandWidget />
        <TopAsinsWidget />
        <CampaignsDropWidget />
        <TopSearchAdsKpisWidget />
      </div>
    </div>
  );
}

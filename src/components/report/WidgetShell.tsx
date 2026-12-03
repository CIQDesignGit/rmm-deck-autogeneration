import {
  Bot,
  CalendarDays,
  ChevronDown,
  Download,
  Info,
  MoreVertical,
  Pencil,
  RefreshCw,
  Database,
  SlidersHorizontal,
} from "lucide-react";

type WidgetShellProps = {
  title: string;
  dateLabel?: string;
  compareLabel?: string;
  filterCount?: number;
  filterMode?: "show" | "hide";
  entityLabel?: string;
  toolbarExtra?: React.ReactNode;
  children: React.ReactNode;
  footerLeft?: React.ReactNode;
  footerRight?: React.ReactNode;
};

export function WidgetShell({
  title,
  dateLabel = "Jan 01, 2026 - Dec 01, 2026",
  compareLabel = "vs. Jan 01, 2025 - Dec 01, 2025",
  filterCount = 0,
  filterMode = "show",
  entityLabel = "SKU",
  toolbarExtra,
  children,
  footerLeft,
  footerRight,
}: WidgetShellProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 px-3 py-2.5">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-ink-primary">{title}</h2>
          <Info className="h-4 w-4 text-ink-tertiary" />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 px-2.5 text-xs text-ink-secondary"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {filterMode === "hide" ? "Hide filter" : "Show filter"}
            <span
              className={[
                "ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold",
                filterCount > 0
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200 text-ink-secondary",
              ].join(" ")}
            >
              {filterCount}
            </span>
          </button>

          <button
            type="button"
            className="inline-flex h-8 items-center gap-2 rounded-md border border-slate-200 px-2.5 text-left text-xs text-ink-secondary"
          >
            <CalendarDays className="h-3.5 w-3.5 shrink-0 text-ink-tertiary" />
            <span>
              <span className="block leading-4">{dateLabel}</span>
              <span className="block text-[10px] leading-3 text-ink-tertiary">
                {compareLabel}
              </span>
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-ink-tertiary" />
          </button>

          {toolbarExtra}

          <IconChip label="Ask AI">
            <Bot className="h-3.5 w-3.5 text-brand-600" />
          </IconChip>
          <IconChip label="Edit widget">
            <Pencil className="h-3.5 w-3.5" />
          </IconChip>
          <IconChip label="Download widget">
            <Download className="h-3.5 w-3.5" />
          </IconChip>
          <IconChip label="More actions">
            <MoreVertical className="h-3.5 w-3.5" />
          </IconChip>
        </div>
      </div>

      {children}

      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-100/70 px-3 py-2 text-xs text-ink-tertiary">
        <div className="flex items-center gap-1.5">
          {footerLeft ?? (
            <>
              <RefreshCw className="h-3.5 w-3.5" />
              Dec 01, 2026
            </>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          {footerRight ?? (
            <>
              <Database className="h-3.5 w-3.5" />
              {entityLabel}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export function IconChip({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-ink-tertiary hover:bg-slate-50 hover:text-ink-secondary"
    >
      {children}
    </button>
  );
}

export function PaginationBar({
  rangeLabel,
  pages,
  activePage = 1,
}: {
  rangeLabel: string;
  pages: Array<number | "ellipsis">;
  activePage?: number;
}) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 px-3 py-2 text-xs text-ink-secondary">
      <span>
        Rows per page:{" "}
        <button type="button" className="inline-flex items-center gap-1 font-medium">
          10
          <ChevronDown className="h-3 w-3" />
        </button>
      </span>
      <span>{rangeLabel}</span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-ink-tertiary"
          aria-label="Previous page"
        >
          ‹
        </button>
        {pages.map((page, index) =>
          page === "ellipsis" ? (
            <span key={`e-${index}`} className="px-1 text-ink-tertiary">
              …
            </span>
          ) : (
            <button
              key={page}
              type="button"
              className={[
                "inline-flex h-7 min-w-7 items-center justify-center rounded-md px-1.5",
                page === activePage
                  ? "bg-blue-600 text-white"
                  : "text-ink-secondary hover:bg-slate-100",
              ].join(" ")}
            >
              {page}
            </button>
          ),
        )}
        <button
          type="button"
          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-ink-tertiary"
          aria-label="Next page"
        >
          ›
        </button>
      </div>
    </div>
  );
}

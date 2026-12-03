"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ChevronDown,
  Info,
  Plus,
  Search,
} from "lucide-react";
import { AutoDeckSchedules } from "@/components/auto-deck/AutoDeckSchedules";
import {
  CREATE_TEMPLATES,
  SAVED_REPORTS,
  type CreateTemplate,
} from "@/data/saved-reports";

export function ReportsHome() {
  const [query, setQuery] = useState("");

  const filteredReports = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAVED_REPORTS;
    return SAVED_REPORTS.filter((report) =>
      report.title.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="flex-1 overflow-auto bg-slate-100">
      <div className="border-b border-slate-200 bg-white px-6 py-3.5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-tertiary">
            AllyAI · Automated Reporting
          </p>
          <h1 className="text-lg font-semibold tracking-tight text-ink-primary">
            Reports
          </h1>
        </div>
      </div>

      <div className="space-y-8 px-6 py-5">
        <AutoDeckSchedules />

        <section>
          <div className="mb-3">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">
              Create report
            </h2>
            <p className="mt-0.5 text-sm text-ink-secondary">
              Start from a blank canvas or a CommerceIQ template.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
            {CREATE_TEMPLATES.map((template) => (
              <CreateTemplateCard key={template.id} template={template} />
            ))}
          </div>
        </section>

        <section>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wide text-ink-tertiary">
                Saved reports
              </h2>
              <p className="mt-0.5 text-sm text-ink-secondary">
                Ally dashboards and custom report views for this customer.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex h-9 w-56 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm text-ink-tertiary">
                <Search className="h-4 w-4 shrink-0" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search reports"
                  className="w-full bg-transparent text-ink-primary outline-none placeholder:text-ink-tertiary"
                  aria-label="Search reports"
                />
              </label>
              <FilterChip label="Owned by: Everyone" />
              <FilterChip label="Sort by: Last Modified Date" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filteredReports.map((report) => {
              const className =
                "block rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-xs transition-colors hover:border-brand-200 hover:bg-brand-50/30";
              const content = (
                <>
                  <h3 className="text-sm font-semibold text-ink-primary">
                    {report.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink-tertiary">
                    Last modified by: {report.modifiedBy} on{" "}
                    {report.modifiedOn}
                  </p>
                </>
              );

              return report.href ? (
                <Link key={report.id} href={report.href} className={className}>
                  {content}
                </Link>
              ) : (
                <div key={report.id} className={className}>
                  {content}
                </div>
              );
            })}
          </div>

          <div className="mt-4 text-center">
            <button
              type="button"
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              show all 55 reports
            </button>
          </div>
        </section>

        <p className="flex items-start gap-2 pb-4 text-xs text-ink-tertiary">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
          Custom reports will be available to view and edit for all team
          members.
        </p>
      </div>
    </div>
  );
}

function FilterChip({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-sm text-ink-secondary"
    >
      {label}
      <ChevronDown className="h-4 w-4 text-ink-tertiary" />
    </button>
  );
}

function CreateTemplateCard({ template }: { template: CreateTemplate }) {
  return (
    <button
      type="button"
      className="flex min-h-[180px] flex-col rounded-xl border border-slate-200 bg-white p-3 text-left shadow-xs transition-colors hover:border-brand-200 hover:shadow-sm"
    >
      <div
        className="mb-3 flex flex-1 items-center justify-center rounded-lg"
        style={{ backgroundColor: `${template.accent}14` }}
      >
        <TemplateIllustration
          type={template.illustration}
          accent={template.accent}
        />
      </div>
      <p className="text-sm font-semibold leading-5 text-ink-primary">
        {template.title}
      </p>
    </button>
  );
}

function TemplateIllustration({
  type,
  accent,
}: {
  type: CreateTemplate["illustration"];
  accent: string;
}) {
  if (type === "blank") {
    return (
      <div className="relative flex h-24 w-20 items-center justify-center rounded-md border border-dashed border-slate-300 bg-white">
        <div className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white shadow-xs">
          <Plus className="h-4 w-4" />
        </div>
        <div className="h-12 w-10 rounded-sm border border-slate-200 bg-slate-50" />
      </div>
    );
  }

  if (type === "bars") {
    return (
      <div className="flex h-24 w-28 items-end justify-center gap-1.5 pb-2">
        {[40, 64, 48, 72, 56].map((height, index) => (
          <div
            key={index}
            className="w-3 rounded-t-sm"
            style={{ height, backgroundColor: accent, opacity: 0.75 }}
          />
        ))}
      </div>
    );
  }

  if (type === "lines") {
    return (
      <svg viewBox="0 0 120 80" className="h-24 w-28" aria-hidden>
        <path
          d="M8 58 C28 52, 36 30, 56 34 S88 58, 112 24"
          fill="none"
          stroke={accent}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M8 66 C30 62, 44 48, 64 50 S92 46, 112 40"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "grid") {
    return (
      <div className="grid h-24 w-28 grid-cols-3 gap-1.5 p-2">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="rounded-sm"
            style={{
              backgroundColor: index % 2 === 0 ? accent : "#cbd5e1",
              opacity: index % 2 === 0 ? 0.7 : 0.5,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-24 w-28 flex-col justify-end gap-1 p-2">
      <div className="flex items-end gap-1">
        {[28, 42, 34, 50].map((height, index) => (
          <div
            key={index}
            className="w-3 rounded-t-sm bg-slate-300"
            style={{ height }}
          />
        ))}
      </div>
      <svg viewBox="0 0 100 24" className="h-6 w-full" aria-hidden>
        <path
          d="M2 18 L28 10 L52 14 L78 6 L98 12"
          fill="none"
          stroke={accent}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

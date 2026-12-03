"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { ChangeValue } from "@/components/report/ChangeValue";
import { METRICS, type Metric } from "@/data/report-home";

export function MetricCards({
  metrics = METRICS,
  showAdd = true,
  showSectionLabel = true,
  columnsClassName = "grid-cols-4 xl:grid-cols-8",
}: {
  metrics?: Metric[];
  showAdd?: boolean;
  showSectionLabel?: boolean;
  columnsClassName?: string;
}) {
  const [selectedId, setSelectedId] = useState(
    metrics.find((metric) => metric.selected)?.id ?? metrics[0]?.id,
  );

  return (
    <div>
      {showSectionLabel ? (
        <p className="mb-2 text-xs font-medium text-ink-tertiary">Metrics</p>
      ) : null}
      <div className={`grid gap-2 ${columnsClassName}`}>
        {metrics.map((metric) => (
          <MetricCard
            key={metric.id}
            metric={metric}
            selected={metric.id === selectedId}
            onSelect={() => setSelectedId(metric.id)}
          />
        ))}
        {showAdd ? (
          <button
            type="button"
            aria-label="Add metric"
            className="flex min-h-[84px] items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white text-ink-tertiary hover:border-brand-400 hover:text-brand-600"
          >
            <Plus className="h-5 w-5" />
          </button>
        ) : null}
      </div>
    </div>
  );
}

function MetricCard({
  metric,
  selected,
  onSelect,
}: {
  metric: Metric;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={[
        "rounded-lg border px-2.5 py-2 text-left shadow-xs transition-colors",
        selected
          ? "border-brand-200 border-t-[3px] border-t-brand-600 bg-brand-50"
          : "border-slate-200 border-t-[3px] border-t-transparent bg-white hover:border-slate-300",
      ].join(" ")}
    >
      <p className="truncate text-[11px] leading-4 text-ink-tertiary">
        {metric.label}
      </p>
      <p className="mt-1 text-base font-semibold tracking-tight text-ink-primary">
        {metric.value}
      </p>
      <div className="mt-1">
        <ChangeValue
          change={metric.change}
          forceColor={
            metric.invertChangeColor
              ? metric.change >= 0
                ? "negative"
                : "positive"
              : undefined
          }
        />
      </div>
    </button>
  );
}

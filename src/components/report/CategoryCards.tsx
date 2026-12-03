"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Switch } from "@ciq-dev/ciq-design-system";
import { ChangeValue } from "@/components/report/ChangeValue";
import { CATEGORIES } from "@/data/report-home";

export function CategoryCards() {
  const [enabled, setEnabled] = useState(true);
  const [selectedId, setSelectedId] = useState(
    CATEGORIES.find((category) => category.selected)?.id ?? CATEGORIES[0].id,
  );

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-ink-secondary">
          <Switch checked={enabled} onCheckedChange={setEnabled} />
          Dimension: Category
        </label>
        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs text-ink-secondary">
          Sorted by descending order
          <X className="h-3 w-3" />
        </span>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((category) => {
          const selected = category.id === selectedId;
          return (
            <button
              key={category.id}
              type="button"
              disabled={!enabled}
              onClick={() => setSelectedId(category.id)}
              className={[
                "min-w-[148px] shrink-0 rounded-lg border bg-white px-3 py-2 text-left shadow-xs",
                selected
                  ? "border-brand-200 border-t-[3px] border-t-brand-600"
                  : "border-slate-200 border-t-[3px] border-t-transparent",
                !enabled ? "opacity-50" : "",
              ].join(" ")}
            >
              <p className="truncate text-xs font-medium capitalize text-ink-secondary">
                {category.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-ink-primary">
                {category.value}
              </p>
              <div className="mt-0.5">
                <ChangeValue change={category.change} />
              </div>
            </button>
          );
        })}
        <div className="flex shrink-0 items-center gap-2 text-xs text-ink-tertiary">
          <span>&amp; 1 Category (s)</span>
          <button
            type="button"
            aria-label="Add category"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

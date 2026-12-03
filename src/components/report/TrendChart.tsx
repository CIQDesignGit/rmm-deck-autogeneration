"use client";

import { useMemo, useState } from "react";
import { Switch } from "@ciq-dev/ciq-design-system";
import { ChevronDown } from "lucide-react";
import { CHART_SERIES } from "@/data/report-home";

const WIDTH = 960;
const HEIGHT = 240;
const PAD = { top: 16, right: 16, bottom: 36, left: 52 };

export function TrendChart() {
  const [plotTrend, setPlotTrend] = useState(true);

  const paths = useMemo(() => {
    const { weeks, current, compare } = CHART_SERIES;
    const innerW = WIDTH - PAD.left - PAD.right;
    const innerH = HEIGHT - PAD.top - PAD.bottom;
    const maxY = 2.5;
    const minY = 1.2;

    const x = (index: number) =>
      PAD.left + (index / (weeks.length - 1)) * innerW;
    const y = (value: number) =>
      PAD.top + ((maxY - value) / (maxY - minY)) * innerH;

    const toPath = (values: number[]) =>
      values
        .map(
          (value, index) =>
            `${index === 0 ? "M" : "L"} ${x(index)} ${y(value)}`,
        )
        .join(" ");

    const yTicks = [1.2, 1.55, 1.9, 2.25];

    return {
      current: toPath(current),
      compare: toPath(compare),
      yTicks: yTicks.map((tick) => ({
        tick,
        y: y(tick),
        label: `$${tick.toFixed(2)}M`,
      })),
      xLabels: weeks.map((label, index) => ({ label, x: x(index) })),
    };
  }, []);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-2 text-sm text-ink-secondary">
          <Switch checked={plotTrend} onCheckedChange={setPlotTrend} />
          Plot Trend line of Jan 01, 2025 - Dec 01, 2025
        </label>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm text-ink-secondary"
        >
          Roll up by: Weeks
          <ChevronDown className="h-4 w-4 text-ink-tertiary" />
        </button>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="h-[240px] w-full min-w-[720px]"
          role="img"
          aria-label="YTD OPS by category trend"
        >
          {paths.yTicks.map((tick) => (
            <g key={tick.tick}>
              <line
                x1={PAD.left}
                x2={WIDTH - PAD.right}
                y1={tick.y}
                y2={tick.y}
                stroke="#e2e8f0"
                strokeDasharray="4 4"
              />
              <text
                x={PAD.left - 8}
                y={tick.y + 4}
                textAnchor="end"
                className="fill-ink-tertiary"
                fontSize="11"
              >
                {tick.label}
              </text>
            </g>
          ))}

          {paths.xLabels.map((label) => (
            <text
              key={label.label}
              x={label.x}
              y={HEIGHT - 12}
              textAnchor="middle"
              className="fill-ink-tertiary"
              fontSize="11"
            >
              {label.label}
            </text>
          ))}

          <path
            d={paths.compare}
            fill="none"
            stroke="#14b8a6"
            strokeWidth="2"
            opacity={plotTrend ? 1 : 0.25}
          />
          <path
            d={paths.current}
            fill="none"
            stroke="#7c3aed"
            strokeWidth="2.5"
            opacity={plotTrend ? 1 : 0.25}
          />
        </svg>
      </div>
    </div>
  );
}

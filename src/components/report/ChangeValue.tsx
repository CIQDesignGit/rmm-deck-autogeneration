import { ArrowDown, ArrowUp } from "lucide-react";

export function ChangeValue({
  change,
  forceColor,
}: {
  change: number | null;
  /** When set, overrides the default up=green / down=red coloring. */
  forceColor?: "positive" | "negative";
}) {
  if (change === null) {
    return <span className="text-xs text-ink-tertiary">NA</span>;
  }

  const isUp = change >= 0;
  const tone =
    forceColor === "positive"
      ? "text-success-600"
      : forceColor === "negative"
        ? "text-danger-600"
        : isUp
          ? "text-success-600"
          : "text-danger-600";

  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${tone}`}>
      {isUp ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
      {Math.abs(change).toFixed(2)}%
    </span>
  );
}

export function MetricValueCell({
  value,
  change,
  align = "right",
  forceColor,
}: {
  value: string;
  change: number | null;
  align?: "left" | "right";
  forceColor?: "positive" | "negative";
}) {
  return (
    <div className={align === "right" ? "text-right" : "text-left"}>
      <div className="text-sm font-medium text-ink-primary">{value}</div>
      <div className={align === "right" ? "flex justify-end" : ""}>
        <ChangeValue change={change} forceColor={forceColor} />
      </div>
    </div>
  );
}

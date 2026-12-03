import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
      <div className="min-w-0 max-w-2xl">
        {eyebrow ? (
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-700">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink-primary">
          {title}
        </h1>
        {description ? (
          <p className="mt-1.5 text-sm leading-5 text-ink-secondary">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}

export function FormSection({
  id,
  title,
  description,
  children,
  complete,
}: {
  id: string;
  step?: number;
  title: string;
  description?: string;
  children: ReactNode;
  complete?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-3 flex items-baseline justify-between gap-3 px-0.5">
        <div>
          <h2 className="text-sm font-semibold text-ink-primary">{title}</h2>
          {description ? (
            <p className="mt-0.5 text-xs text-ink-tertiary">{description}</p>
          ) : null}
        </div>
        {complete ? (
          <span className="shrink-0 text-[11px] font-medium text-success-600">
            Done
          </span>
        ) : null}
      </div>
      <div className="space-y-5 rounded-xl border border-slate-200/80 bg-white px-5 py-5 shadow-xs">
        {children}
      </div>
    </section>
  );
}

export function FieldLabel({
  children,
  required,
  hint,
}: {
  children: ReactNode;
  required?: boolean;
  hint?: string;
}) {
  return (
    <div className="mb-2">
      <p className="text-sm font-medium text-ink-primary">
        {children}
        {required ? <span className="text-danger-600"> *</span> : null}
      </p>
      {hint ? <p className="mt-0.5 text-xs text-ink-tertiary">{hint}</p> : null}
    </div>
  );
}

export function ChoiceCard({
  selected,
  disabled,
  title,
  description,
  onClick,
  badge,
}: {
  selected?: boolean;
  disabled?: boolean;
  title: string;
  description?: string;
  onClick?: () => void;
  badge?: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={[
        "rounded-xl border px-4 py-3 text-left transition-colors",
        disabled
          ? "cursor-not-allowed border-slate-100 bg-slate-50 opacity-60"
          : selected
            ? "border-brand-600 bg-brand-50 ring-1 ring-brand-600/20"
            : "border-slate-200 bg-white hover:border-slate-300",
      ].join(" ")}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-ink-primary">{title}</span>
        {badge ? (
          <span className="rounded-md bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-ink-tertiary">
            {badge}
          </span>
        ) : null}
      </div>
      {description ? (
        <p className="mt-1 text-xs leading-4 text-ink-tertiary">{description}</p>
      ) : null}
    </button>
  );
}

export function Callout({
  tone = "info",
  children,
}: {
  tone?: "info" | "warning" | "success" | "danger" | "muted";
  children: ReactNode;
}) {
  const styles = {
    info: "border-blue-200 bg-blue-50 text-blue-900",
    warning: "border-amber-200 bg-amber-50 text-amber-950",
    success: "border-success-200 bg-success-50 text-success-600",
    danger: "border-red-200 bg-red-50 text-danger-600",
    muted: "border-transparent bg-transparent px-0 py-0 text-ink-tertiary",
  } as const;
  return (
    <div className={`rounded-xl border px-3.5 py-3 text-sm ${styles[tone]}`}>
      {children}
    </div>
  );
}

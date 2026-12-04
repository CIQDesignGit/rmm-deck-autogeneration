"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@ciq-dev/ciq-design-system";
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  FileText,
  LoaderCircle,
  XCircle,
} from "lucide-react";
import { RUN_STEPS } from "@/data/auto-deck";
import { Callout } from "@/components/auto-deck/ui";

type RunStatus =
  | "running"
  | "succeeded"
  | "succeeded with warnings"
  | "blocked"
  | "failed";

export function RunDetail({ runId }: { runId: string }) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<RunStatus>("running");

  useEffect(() => {
    if (status !== "running") return;
    if (step >= RUN_STEPS.length - 1) {
      const t = window.setTimeout(
        () => setStatus("succeeded with warnings"),
        800,
      );
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setStep((current) => current + 1), 900);
    return () => window.clearTimeout(t);
  }, [step, status]);

  const progressPct =
    status === "running"
      ? Math.round(((step + 0.35) / RUN_STEPS.length) * 100)
      : 100;

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-slate-100">
      <header className="border-b border-slate-200 bg-white px-6 py-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-700">
          Presentation · Run {runId}
        </p>
        <div className="mt-1 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-ink-primary">
              Kellanova WBR — Core Search + DSP
            </h1>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-secondary">
              <Meta label="Period" value="Dec 01 – Dec 07, 2026" />
              <Meta label="Trigger" value="Manual" />
              <Meta label="Started" value="Dec 02, 2026 15:05 PT" />
              <Meta
                label="Duration"
                value={status === "running" ? "…" : "3m 12s"}
              />
            </div>
          </div>
          <StatusBadge status={status} />
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className={[
              "h-full rounded-full transition-all duration-500",
              status === "failed" ? "bg-danger-600" : "bg-brand-600",
            ].join(" ")}
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      <div className="mx-auto w-full max-w-3xl flex-1 space-y-4 overflow-auto px-6 py-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="mb-4 text-sm font-semibold text-ink-primary">
            Progress
          </h2>
          <ol className="space-y-0">
            {RUN_STEPS.map((label, index) => {
              const done =
                index < step ||
                (status !== "running" && status !== "failed") ||
                (status === "failed" && index < step);
              const active = index === step && status === "running";
              const failedHere = status === "failed" && index === step;
              return (
                <li key={label} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    {failedHere ? (
                      <XCircle className="size-5 text-danger-600" />
                    ) : done && !active ? (
                      <CheckCircle2 className="size-5 text-success-600" />
                    ) : active ? (
                      <LoaderCircle className="size-5 animate-spin text-brand-600" />
                    ) : (
                      <Circle className="size-5 text-slate-300" />
                    )}
                    {index < RUN_STEPS.length - 1 ? (
                      <div
                        className={[
                          "my-1 w-px flex-1 min-h-[18px]",
                          done ? "bg-success-200" : "bg-slate-200",
                        ].join(" ")}
                      />
                    ) : null}
                  </div>
                  <div className="pb-4">
                    <p
                      className={[
                        "text-sm",
                        active || failedHere
                          ? "font-semibold text-ink-primary"
                          : done
                            ? "font-medium text-ink-secondary"
                            : "text-ink-tertiary",
                      ].join(" ")}
                    >
                      {label}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {status === "failed" ? (
          <Callout tone="danger">
            <div className="flex items-start gap-2">
              <XCircle className="mt-0.5 size-4 shrink-0" />
              <div>
                <p className="font-semibold">Run failed</p>
                <p className="mt-1 text-sm">
                  Amazon DSP metric view returned no rows for the period. Retry
                  after data lands, or remove DSP from scope and re-run.
                </p>
                <div className="mt-3 flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => {
                      setStatus("running");
                      setStep(0);
                    }}
                  >
                    Retry
                  </Button>
                  <Button variant="outline" size="sm">
                    Contact support
                  </Button>
                </div>
              </div>
            </div>
          </Callout>
        ) : null}

        {status.startsWith("succeeded") ? (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="text-sm font-semibold text-ink-primary">Outputs</h2>
            <ul className="mt-3 space-y-2">
              <OutputRow
                icon={ExternalLink}
                label="Draft presentation (Google Slides)"
                href="#"
              />
              <OutputRow icon={FileText} label="Run log" muted="Collapsed" />
            </ul>
            <div className="mt-4 space-y-2 rounded-xl bg-slate-50 px-3.5 py-3 text-xs leading-5 text-ink-secondary">
              <p>
                <span className="font-semibold text-ink-primary">Inputs:</span>{" "}
                setup v2 · skill Kellanova WBR voice v3 · standing context
              </p>
              <p>
                <span className="font-semibold text-ink-primary">
                  Data coverage:
                </span>{" "}
                Search OK · DSP no pacing
              </p>
              {status === "succeeded with warnings" ? (
                <p className="font-medium text-amber-800">
                  Warning: DSP pacing unavailable — slide annotated.
                </p>
              ) : null}
            </div>
          </section>
        ) : null}

        <div className="flex flex-wrap gap-2 pb-8">
          {status === "running" ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setStatus("failed")}
            >
              Cancel
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={() => {
                setStatus("running");
                setStep(0);
              }}
            >
              Re-run
            </Button>
          )}
          <Button asChild variant="outline" size="sm">
            <Link href={`/auto-deck/${runId.replace(/^run-/, "")}/preview`}>
              Preview presentation
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/">Back to Reports</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <span>
      <span className="text-ink-tertiary">{label}</span> · {value}
    </span>
  );
}

function OutputRow({
  icon: Icon,
  label,
  href,
  muted,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href?: string;
  muted?: string;
}) {
  return (
    <li className="flex items-center justify-between rounded-xl border border-slate-200 px-3.5 py-2.5">
      <span className="inline-flex items-center gap-2 text-sm font-medium text-ink-primary">
        <Icon className="size-4 text-ink-tertiary" />
        {href ? (
          <a href={href} className="text-brand-700 hover:underline">
            {label}
          </a>
        ) : (
          label
        )}
      </span>
      {muted ? (
        <span className="text-xs text-ink-tertiary">{muted}</span>
      ) : null}
    </li>
  );
}

function StatusBadge({ status }: { status: RunStatus }) {
  const styles: Record<RunStatus, string> = {
    running: "bg-brand-50 text-brand-700",
    succeeded: "bg-success-50 text-success-600",
    "succeeded with warnings": "bg-amber-50 text-amber-800",
    blocked: "bg-orange-50 text-orange-800",
    failed: "bg-red-50 text-danger-600",
  };
  return (
    <span
      className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-semibold capitalize ${styles[status]}`}
    >
      {status}
    </span>
  );
}

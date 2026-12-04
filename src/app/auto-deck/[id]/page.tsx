import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@ciq-dev/ciq-design-system";
import { StatusChip } from "@/components/auto-deck/StatusChip";
import { AppShell } from "@/components/shell/AppShell";
import { SCHEDULED_REPORTS } from "@/data/auto-deck";

export default function AutoDeckScheduleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <AppShell topBar={{ variant: "reports-home" }}>
      <Suspense fallback={<ScheduleDetailFallback />}>
        <ScheduleDetail params={params} />
      </Suspense>
    </AppShell>
  );
}

function ScheduleDetailFallback() {
  return (
    <div className="flex-1 overflow-auto bg-slate-100 px-6 py-5">
      <div className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-5 shadow-xs">
        <div className="h-3 w-28 animate-pulse rounded bg-slate-200" />
        <div className="mt-3 h-6 w-64 animate-pulse rounded bg-slate-200" />
        <div className="mt-4 h-4 w-80 max-w-full animate-pulse rounded bg-slate-100" />
      </div>
    </div>
  );
}

async function ScheduleDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const schedule =
    SCHEDULED_REPORTS.find((item) => item.id === id) ?? SCHEDULED_REPORTS[0];

  return (
    <div className="flex-1 overflow-auto bg-slate-100 px-6 py-5">
        <div className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs text-ink-tertiary">
                Scheduled presentation
              </p>
              <h1 className="mt-1 text-xl font-semibold text-ink-primary">
                {schedule.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-ink-secondary">
                <span>{schedule.type}</span>
                <span>·</span>
                <span>{schedule.scopeSummary}</span>
                <StatusChip status={schedule.lastRunStatus} />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href={`/auto-deck/setup?id=${schedule.id}`}>
                  Edit setup
                </Link>
              </Button>
              <Button asChild size="sm">
                <Link href={`/auto-deck/${schedule.id}/preview`}>
                  Preview presentation
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href={`/auto-deck/runs/run-${schedule.id}`}>Run now</Link>
              </Button>
            </div>
          </div>
          <dl className="mt-6 grid gap-3 text-sm md:grid-cols-2">
            <div>
              <dt className="text-xs text-ink-tertiary">Cadence</dt>
              <dd className="text-ink-primary">{schedule.cadence}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-tertiary">Next run</dt>
              <dd className="text-ink-primary">{schedule.nextRun}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-tertiary">Owner</dt>
              <dd className="text-ink-primary">{schedule.owner}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-tertiary">Context reminder</dt>
              <dd className="text-ink-primary">24h before run · in-app + email</dd>
            </div>
          </dl>
          <div className="mt-6">
            <Button asChild variant="outline" size="sm">
              <Link href="/">Back to Reports</Link>
            </Button>
          </div>
        </div>
    </div>
  );
}

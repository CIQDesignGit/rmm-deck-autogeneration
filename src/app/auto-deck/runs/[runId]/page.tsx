import { Suspense } from "react";
import { RunDetail } from "@/components/auto-deck/RunDetail";
import { AppShell } from "@/components/shell/AppShell";

export default function AutoDeckRunPage({
  params,
}: {
  params: Promise<{ runId: string }>;
}) {
  return (
    <AppShell topBar={{ variant: "reports-home" }}>
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center text-sm text-ink-tertiary">
            Loading run…
          </div>
        }
      >
        <RunContent params={params} />
      </Suspense>
    </AppShell>
  );
}

async function RunContent({
  params,
}: {
  params: Promise<{ runId: string }>;
}) {
  const { runId } = await params;
  return <RunDetail runId={runId} />;
}

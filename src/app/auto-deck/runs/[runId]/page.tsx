import { RunDetail } from "@/components/auto-deck/RunDetail";
import { AppShell } from "@/components/shell/AppShell";

export default async function AutoDeckRunPage({
  params,
}: {
  params: Promise<{ runId: string }>;
}) {
  const { runId } = await params;
  return (
    <AppShell topBar={{ variant: "reports-home" }}>
      <RunDetail runId={runId} />
    </AppShell>
  );
}

import { ContextRequest } from "@/components/auto-deck/ContextRequest";
import { AppShell } from "@/components/shell/AppShell";

export default async function AutoDeckContextPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <AppShell topBar={{ variant: "reports-home" }}>
      <ContextRequest setupId={id} />
    </AppShell>
  );
}

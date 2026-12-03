import { PreviewTune } from "@/components/auto-deck/PreviewTune";
import { AppShell } from "@/components/shell/AppShell";

export default async function AutoDeckPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <AppShell topBar={{ variant: "reports-home" }}>
      <PreviewTune setupId={id} />
    </AppShell>
  );
}

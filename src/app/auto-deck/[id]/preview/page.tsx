import { Suspense } from "react";
import { PreviewTune } from "@/components/auto-deck/PreviewTune";
import { AppShell } from "@/components/shell/AppShell";

export default function AutoDeckPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <AppShell topBar={{ variant: "reports-home" }}>
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center text-sm text-ink-tertiary">
            Loading preview…
          </div>
        }
      >
        <PreviewContent params={params} />
      </Suspense>
    </AppShell>
  );
}

async function PreviewContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PreviewTune setupId={id} />;
}

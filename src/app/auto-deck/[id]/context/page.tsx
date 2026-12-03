import { Suspense } from "react";
import { ContextRequest } from "@/components/auto-deck/ContextRequest";
import { AppShell } from "@/components/shell/AppShell";

export default function AutoDeckContextPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <AppShell topBar={{ variant: "reports-home" }}>
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center text-sm text-ink-tertiary">
            Loading context request…
          </div>
        }
      >
        <ContextRequestContent params={params} />
      </Suspense>
    </AppShell>
  );
}

async function ContextRequestContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ContextRequest setupId={id} />;
}

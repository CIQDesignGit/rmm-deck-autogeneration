import { Suspense } from "react";
import { SetupWizard } from "@/components/auto-deck/SetupWizard";
import { AppShell } from "@/components/shell/AppShell";

export default function AutoDeckSetupPage() {
  return (
    <AppShell topBar={{ variant: "reports-home" }}>
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center text-sm text-ink-tertiary">
            Loading setup…
          </div>
        }
      >
        <SetupWizard />
      </Suspense>
    </AppShell>
  );
}

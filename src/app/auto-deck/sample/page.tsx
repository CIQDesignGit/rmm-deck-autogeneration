import Link from "next/link";
import { Button } from "@ciq-dev/ciq-design-system";
import { AppShell } from "@/components/shell/AppShell";

export default function SampleDeckPage() {
  return (
    <AppShell topBar={{ variant: "reports-home" }}>
      <div className="flex flex-1 items-center justify-center bg-slate-100 px-6">
        <div className="max-w-lg rounded-xl border border-slate-200 bg-white p-6 text-center shadow-xs">
          <h1 className="text-xl font-semibold text-ink-primary">
            Sample presentation
          </h1>
          <p className="mt-2 text-sm text-ink-secondary">
            Placeholder for the sample combined WBR presentation. Export format
            details will be specified later — this link is here for the
            empty-state CTA.
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <Button asChild size="sm">
              <Link href="/auto-deck/setup">Create presentation</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/">Back to Reports</Link>
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

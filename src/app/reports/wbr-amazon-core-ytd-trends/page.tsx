import { ReportWorkbench } from "@/components/report/ReportWorkbench";
import { AppShell } from "@/components/shell/AppShell";

export default function WbrAmazonCoreYtdTrendsPage() {
  return (
    <AppShell topBar={{ variant: "report-detail" }}>
      <ReportWorkbench />
    </AppShell>
  );
}

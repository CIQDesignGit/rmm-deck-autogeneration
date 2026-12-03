import { ReportsHome } from "@/components/reports/ReportsHome";
import { AppShell } from "@/components/shell/AppShell";

export default function Home() {
  return (
    <AppShell topBar={{ variant: "reports-home" }}>
      <ReportsHome />
    </AppShell>
  );
}

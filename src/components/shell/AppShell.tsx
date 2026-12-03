import { AppSidebar } from "@/components/shell/AppSidebar";
import { TopBar, type TopBarProps } from "@/components/shell/TopBar";

export function AppShell({
  children,
  topBar,
}: {
  children: React.ReactNode;
  topBar?: TopBarProps;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar {...topBar} />
        {children}
      </div>
    </div>
  );
}

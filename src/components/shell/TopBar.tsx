import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@ciq-dev/ciq-design-system";
import {
  Bell,
  ChevronRight,
  CircleHelp,
  Download,
  Home,
  Lightbulb,
  MoreHorizontal,
  Search,
} from "lucide-react";

export type TopBarVariant = "reports-home" | "report-detail";

export type TopBarProps = {
  variant?: TopBarVariant;
};

export function TopBar({ variant = "reports-home" }: TopBarProps) {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4">
      <Breadcrumb>
        <BreadcrumbList className="text-sm text-ink-tertiary">
          <BreadcrumbItem>
            <BreadcrumbLink asChild className="text-ink-tertiary">
              <Link href="/">
                <Home className="h-4 w-4" />
                <span className="sr-only">Home</span>
              </Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-3.5 w-3.5" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            {variant === "reports-home" ? (
              <BreadcrumbPage className="text-ink-primary">
                Reports
              </BreadcrumbPage>
            ) : (
              <BreadcrumbLink asChild className="text-ink-secondary">
                <Link href="/">Reports</Link>
              </BreadcrumbLink>
            )}
          </BreadcrumbItem>
          {variant === "report-detail" ? (
            <>
              <BreadcrumbSeparator>
                <ChevronRight className="h-3.5 w-3.5" />
              </BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage className="text-ink-primary">V2</BreadcrumbPage>
              </BreadcrumbItem>
              <BreadcrumbSeparator>
                <MoreHorizontal className="h-3.5 w-3.5" />
              </BreadcrumbSeparator>
            </>
          ) : (
            <BreadcrumbSeparator>
              <ChevronRight className="h-3.5 w-3.5" />
            </BreadcrumbSeparator>
          )}
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-1">
        {variant === "reports-home" ? (
          <IconButton label="Search">
            <Search className="h-4 w-4" />
          </IconButton>
        ) : (
          <>
            <IconButton label="Insights">
              <Lightbulb className="h-4 w-4" />
            </IconButton>
            <IconButton label="Download">
              <Download className="h-4 w-4" />
            </IconButton>
          </>
        )}
        <IconButton label="Help">
          <CircleHelp className="h-4 w-4" />
        </IconButton>
        <IconButton label="Notifications" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-danger-600" />
        </IconButton>
        <div
          className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-ink-secondary"
          aria-label="Account VW"
        >
          VW
        </div>
      </div>
    </header>
  );
}

function IconButton({
  children,
  label,
  className = "",
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`flex h-8 w-8 items-center justify-center rounded-md text-ink-tertiary hover:bg-slate-100 hover:text-ink-secondary ${className}`}
    >
      {children}
    </button>
  );
}

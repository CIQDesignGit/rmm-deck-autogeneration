import Link from "next/link";
import { Badge } from "@ciq-dev/ciq-design-system";
import {
  BarChart3,
  Bot,
  ChevronDown,
  ClipboardCheck,
  FileText,
  Globe,
  LayoutDashboard,
  Newspaper,
  Puzzle,
  Search,
  Settings,
  Sparkles,
  Star,
  Swords,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { NAV_SECTIONS } from "@/data/report-home";

const ICONS = {
  "layout-dashboard": LayoutDashboard,
  "bar-chart-3": BarChart3,
  sparkles: Sparkles,
  bot: Bot,
  newspaper: Newspaper,
  "trending-up": TrendingUp,
  "file-text": FileText,
  trophy: Trophy,
  globe: Globe,
  star: Star,
  swords: Swords,
  "clipboard-check": ClipboardCheck,
} as const;

export function AppSidebar() {
  return (
    <aside className="flex h-screen w-sidebar shrink-0 flex-col bg-sidebar text-sidebar-fg">
      <div className="flex items-center gap-2 px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-600 text-xs font-bold text-white">
            CQ
          </div>
          <span className="text-sm font-semibold tracking-tight text-white">
            CommerceIQ
          </span>
        </Link>
      </div>

      <div className="px-3">
        <button
          type="button"
          className="flex w-full items-center justify-between rounded-md border border-sidebar-border bg-sidebar-elevated px-3 py-2 text-left text-sm text-white"
        >
          <span className="flex items-center gap-2">
            <span className="text-base leading-none">🇺🇸</span>
            US Amazon
          </span>
          <ChevronDown className="h-4 w-4 text-sidebar-fg-muted" />
        </button>
      </div>

      <div className="px-3 pt-3">
        <label className="flex items-center gap-2 rounded-md border border-sidebar-border bg-sidebar-elevated px-3 py-2 text-sm text-sidebar-fg-muted">
          <Search className="h-4 w-4 shrink-0" />
          <input
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-sidebar-fg-muted"
            placeholder="Search for SKUs"
            aria-label="Search for SKUs"
          />
        </label>
      </div>

      <nav className="mt-4 flex-1 overflow-y-auto px-2 pb-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="mb-4">
            <p className="px-2 pb-2 text-[11px] font-semibold tracking-wide text-sidebar-fg-muted">
              {section.label}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = ICONS[item.icon];
                const active = "active" in item && item.active;
                const badge = "badge" in item ? item.badge : undefined;
                const href = "href" in item && item.href ? item.href : "#";
                const className = [
                  "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm",
                  active
                    ? "bg-brand-600 font-medium text-white"
                    : "text-sidebar-fg hover:bg-sidebar-muted",
                ].join(" ");

                return (
                  <li key={item.label}>
                    {href === "#" ? (
                      <a href="#" className={className}>
                        <Icon className="h-4 w-4 shrink-0 opacity-90" />
                        <span className="flex-1 truncate">{item.label}</span>
                        {badge ? (
                          <Badge
                            variant="defaultLight"
                            className="h-5 rounded px-1.5 text-[10px] font-semibold uppercase"
                          >
                            {badge}
                          </Badge>
                        ) : null}
                      </a>
                    ) : (
                      <Link href={href} className={className}>
                        <Icon className="h-4 w-4 shrink-0 opacity-90" />
                        <span className="flex-1 truncate">{item.label}</span>
                        {badge ? (
                          <Badge
                            variant="defaultLight"
                            className="h-5 rounded px-1.5 text-[10px] font-semibold uppercase"
                          >
                            {badge}
                          </Badge>
                        ) : null}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border px-2 py-3">
        <a
          href="#"
          className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-sidebar-fg hover:bg-sidebar-muted"
        >
          <Settings className="h-4 w-4" />
          Tools and Settings
        </a>
        <a
          href="#"
          className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-sidebar-fg hover:bg-sidebar-muted"
        >
          <Puzzle className="h-4 w-4" />
          Chrome Plugin
        </a>
      </div>
    </aside>
  );
}

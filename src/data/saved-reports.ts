export type CreateTemplate = {
  id: string;
  title: string;
  accent: string;
  illustration: "blank" | "bars" | "lines" | "grid" | "mixed";
};

export type SavedReport = {
  id: string;
  title: string;
  modifiedBy: string;
  modifiedOn: string;
  href?: string;
};

export const CREATE_TEMPLATES: CreateTemplate[] = [
  {
    id: "blank",
    title: "Start Blank Report",
    accent: "#3b82f6",
    illustration: "blank",
  },
  {
    id: "sales-ops",
    title: "Sales & Ops Business Review (Shipped COGS)",
    accent: "#14b8a6",
    illustration: "bars",
  },
  {
    id: "retail-media",
    title: "Retail Media: Strategic Insights",
    accent: "#7c3aed",
    illustration: "lines",
  },
  {
    id: "tentpole",
    title: "Tentpole Event Deepdive",
    accent: "#f97316",
    illustration: "grid",
  },
  {
    id: "npl",
    title: "New Product Launch Tracker",
    accent: "#0ea5e9",
    illustration: "mixed",
  },
];

export const SAVED_REPORTS: SavedReport[] = [
  {
    id: "wbr-amazon-core-ytd-trends",
    title: "WBR - Amazon Core YTD Trends",
    modifiedBy: "vj.w@commerceiq.ai",
    modifiedOn: "Dec 01, 2026",
    href: "/reports/wbr-amazon-core-ytd-trends",
  },
  {
    id: "program-view",
    title: "Program View",
    modifiedBy: "anjali.p@commerceiq.ai",
    modifiedOn: "Nov 28, 2026",
  },
  {
    id: "pk-retail-media",
    title: "PK Retail Media: Strategic Insights",
    modifiedBy: "pk.ops@commerceiq.ai",
    modifiedOn: "Nov 22, 2026",
  },
  {
    id: "pringles-snack-stacks",
    title: "Pringles Snack Stacks Overview",
    modifiedBy: "brand.ops@commerceiq.ai",
    modifiedOn: "Nov 18, 2026",
  },
  {
    id: "bfcm-weekly",
    title: "BFCM Weekly Pulse",
    modifiedBy: "media.team@commerceiq.ai",
    modifiedOn: "Nov 12, 2026",
  },
  {
    id: "category-health",
    title: "Category Health Scorecard",
    modifiedBy: "nam.team@commerceiq.ai",
    modifiedOn: "Nov 08, 2026",
  },
  {
    id: "ad-efficiency",
    title: "Ad Efficiency Deep Dive",
    modifiedBy: "rmm.ops@commerceiq.ai",
    modifiedOn: "Nov 03, 2026",
  },
  {
    id: "asp-watchlist",
    title: "ASP Watchlist",
    modifiedBy: "pricing@commerceiq.ai",
    modifiedOn: "Oct 29, 2026",
  },
  {
    id: "share-of-voice",
    title: "Share of Voice Tracker",
    modifiedBy: "insights@commerceiq.ai",
    modifiedOn: "Oct 21, 2026",
  },
];

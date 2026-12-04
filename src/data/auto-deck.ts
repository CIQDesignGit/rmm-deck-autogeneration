export type ScheduleStatus =
  | "Scheduled"
  | "Awaiting context"
  | "Generating"
  | "Needs review"
  | "In review"
  | "Published"
  | "Failed"
  | "Blocked"
  | "Paused";

export type ReportType = "WBR" | "MBR" | "QBR";

export type ScheduledReport = {
  id: string;
  name: string;
  type: ReportType;
  scopeSummary: string;
  cadence: string;
  nextRun: string;
  lastRunStatus: ScheduleStatus;
  owner: string;
  paused?: boolean;
};

export type PastDeckStatus = "Generated" | "Failed";

export type PastDeck = {
  id: string;
  period: string;
  type: ReportType;
  reportName: string;
  status: PastDeckStatus;
  generatedAt: string;
};

export type DraftPpt = {
  id: string;
  name: string;
  type: ReportType;
  scopeSummary: string;
  missing: string;
  updatedAt: string;
  owner: string;
};

export const CUSTOMER_NAME = "Kellanova US";

export const AVAILABLE_RETAILERS = [
  { id: "amazon", label: "Amazon", enabled: true },
  { id: "walmart", label: "Walmart", enabled: true },
  { id: "target", label: "Target", enabled: true },
  { id: "instacart", label: "Instacart", enabled: true },
] as const;

export const AD_TYPES = [
  {
    id: "search",
    label: "Search",
    enabled: true,
    reason: null,
  },
  {
    id: "dsp",
    label: "DSP",
    enabled: true,
    reason: "Amazon DSP US only",
  },
  {
    id: "display",
    label: "Display",
    enabled: false,
    reason: "CommerceIQ reports Display for Amazon only; not in Presentations Phase 1",
  },
] as const;

export const SCHEDULED_REPORTS: ScheduledReport[] = [
  {
    id: "sched-wbr-core",
    name: "Kellanova WBR — Core Search + DSP",
    type: "WBR",
    scopeSummary: "Search + DSP, 3 retailers",
    cadence: "Weekly · Mondays 08:00 PT",
    nextRun: "Dec 08, 2026 08:00 PT",
    lastRunStatus: "Needs review",
    owner: "vj.w@commerceiq.ai",
  },
  {
    id: "sched-mbr-media",
    name: "Kellanova MBR — Retail Media",
    type: "MBR",
    scopeSummary: "Search, 4 retailers",
    cadence: "Monthly · 1st business day",
    nextRun: "Jan 02, 2027 09:00 PT",
    lastRunStatus: "Scheduled",
    owner: "anjali.p@commerceiq.ai",
  },
  {
    id: "sched-wbr-awaiting",
    name: "Pringles WBR — Amazon",
    type: "WBR",
    scopeSummary: "Search, 1 retailer",
    cadence: "Biweekly · Fridays 07:00 PT",
    nextRun: "Dec 05, 2026 07:00 PT",
    lastRunStatus: "Awaiting context",
    owner: "media.team@commerceiq.ai",
  },
  {
    id: "sched-wbr-failed",
    name: "BFY Accelerator WBR",
    type: "WBR",
    scopeSummary: "Search + DSP, 2 retailers",
    cadence: "Weekly · Tuesdays 08:00 PT",
    nextRun: "Dec 09, 2026 08:00 PT",
    lastRunStatus: "Failed",
    owner: "rmm.ops@commerceiq.ai",
  },
  {
    id: "sched-wbr-cheezit",
    name: "Cheez-It WBR — Cross-retailer",
    type: "WBR",
    scopeSummary: "Search, 4 retailers",
    cadence: "Weekly · Wednesdays 08:00 PT",
    nextRun: "Dec 10, 2026 08:00 PT",
    lastRunStatus: "Scheduled",
    owner: "brand.ops@commerceiq.ai",
  },
  {
    id: "sched-mbr-dsp",
    name: "Kellanova MBR — DSP Deep Dive",
    type: "MBR",
    scopeSummary: "DSP, 1 retailer",
    cadence: "Monthly · 15th",
    nextRun: "Dec 15, 2026 09:00 PT",
    lastRunStatus: "In review",
    owner: "anjali.p@commerceiq.ai",
  },
  {
    id: "sched-wbr-paused",
    name: "RXBAR WBR — Amazon",
    type: "WBR",
    scopeSummary: "Search, 1 retailer",
    cadence: "Weekly · Thursdays 07:30 PT",
    nextRun: "—",
    lastRunStatus: "Paused",
    owner: "media.team@commerceiq.ai",
    paused: true,
  },
  {
    id: "sched-wbr-gen",
    name: "Pop-Tarts WBR — Amazon + Walmart",
    type: "WBR",
    scopeSummary: "Search + DSP, 2 retailers",
    cadence: "Biweekly · Mondays 08:00 PT",
    nextRun: "Dec 15, 2026 08:00 PT",
    lastRunStatus: "Generating",
    owner: "vj.w@commerceiq.ai",
  },
];

export const PAST_DECKS: PastDeck[] = [
  {
    id: "deck-1",
    period: "Nov 24 – Nov 30, 2026",
    type: "WBR",
    reportName: "Kellanova WBR — Core Search + DSP",
    status: "Generated",
    generatedAt: "Dec 01, 2026 08:12 PT",
  },
  {
    id: "deck-2",
    period: "Nov 17 – Nov 23, 2026",
    type: "WBR",
    reportName: "Kellanova WBR — Core Search + DSP",
    status: "Generated",
    generatedAt: "Nov 24, 2026 08:09 PT",
  },
  {
    id: "deck-3",
    period: "Oct 2026",
    type: "MBR",
    reportName: "Kellanova MBR — Retail Media",
    status: "Generated",
    generatedAt: "Nov 02, 2026 09:01 PT",
  },
  {
    id: "deck-4",
    period: "Nov 10 – Nov 16, 2026",
    type: "WBR",
    reportName: "Pringles WBR — Amazon",
    status: "Generated",
    generatedAt: "Nov 17, 2026 07:05 PT",
  },
  {
    id: "deck-5",
    period: "Nov 03 – Nov 09, 2026",
    type: "WBR",
    reportName: "Cheez-It WBR — Cross-retailer",
    status: "Generated",
    generatedAt: "Nov 10, 2026 08:14 PT",
  },
  {
    id: "deck-6",
    period: "Oct 27 – Nov 02, 2026",
    type: "WBR",
    reportName: "Kellanova WBR — Core Search + DSP",
    status: "Generated",
    generatedAt: "Nov 03, 2026 08:08 PT",
  },
  {
    id: "deck-7",
    period: "Sep 2026",
    type: "MBR",
    reportName: "Kellanova MBR — Retail Media",
    status: "Generated",
    generatedAt: "Oct 01, 2026 09:02 PT",
  },
  {
    id: "deck-8",
    period: "Oct 20 – Oct 26, 2026",
    type: "WBR",
    reportName: "BFY Accelerator WBR",
    status: "Failed",
    generatedAt: "Oct 27, 2026 08:04 PT",
  },
];

export const DRAFT_PPTS: DraftPpt[] = [
  {
    id: "draft-cross-retail",
    name: "Kellanova WBR — Multi-retailer draft",
    type: "WBR",
    scopeSummary: "Search + DSP · Amazon, Walmart, Target",
    missing: "Ally report link · Output folder",
    updatedAt: "Dec 02, 2026 14:22 PT",
    owner: "vj.w@commerceiq.ai",
  },
  {
    id: "draft-mbr-q4",
    name: "Q4 MBR draft — Retail Media",
    type: "MBR",
    scopeSummary: "Search · 4 retailers",
    missing: "Report type · Scope",
    updatedAt: "Dec 01, 2026 09:10 PT",
    owner: "anjali.p@commerceiq.ai",
  },
  {
    id: "draft-pringles",
    name: "Pringles WBR — Untitled",
    type: "WBR",
    scopeSummary: "Search · Amazon",
    missing: "Report name · Schedule",
    updatedAt: "Nov 28, 2026 16:45 PT",
    owner: "media.team@commerceiq.ai",
  },
  {
    id: "draft-bfy",
    name: "BFY Accelerator — setup in progress",
    type: "WBR",
    scopeSummary: "Search + DSP · 2 retailers",
    missing: "Template mapping",
    updatedAt: "Nov 26, 2026 11:03 PT",
    owner: "rmm.ops@commerceiq.ai",
  },
];

export const STATUS_STYLES: Record<ScheduleStatus, string> = {
  Scheduled: "bg-slate-100 text-ink-secondary",
  "Awaiting context": "bg-amber-50 text-amber-800",
  Generating: "bg-brand-50 text-brand-700",
  "Needs review": "bg-blue-50 text-blue-700",
  "In review": "bg-blue-100 text-blue-800",
  Published: "bg-success-50 text-success-600",
  Failed: "bg-red-50 text-danger-600",
  Blocked: "bg-orange-50 text-orange-800",
  Paused: "bg-slate-200 text-ink-tertiary",
};

export const PAST_STATUS_STYLES: Record<PastDeckStatus, string> = {
  Generated: "bg-success-50 text-success-600",
  Failed: "bg-red-50 text-danger-600",
};

export type SetupDraft = {
  id: string;
  customer: string;
  name: string;
  type: ReportType;
  sourceReportId: string;
  widgetIds: string[];
  adTypes: string[];
  retailers: string[];
  deckMode: "combined" | "separate";
  allyReportUrl: string;
  allyValidated: boolean;
  attachments: Array<{ id: string; name: string }>;
  reportsFolderLinked: boolean;
  reportsFolderName: string;
  template: "mapped" | "default";
  hasTemplateMapping: boolean;
  additionalContext: string;
  recurringEnabled: boolean;
  cadence: "weekly" | "biweekly" | "monthly";
  dayOfWeek: string;
  dayOfMonth: string;
  time: string;
  timezone: string;
  weekStart: "sunday" | "monday";
  subscribers: string[];
  version: number;
  updatedAt: string;
};

export const DEFAULT_SOURCE_REPORT_ID = "wbr-amazon-core-ytd-trends";

export const DEFAULT_SETUP: SetupDraft = {
  id: "draft-new",
  customer: CUSTOMER_NAME,
  name: "",
  type: "WBR",
  sourceReportId: DEFAULT_SOURCE_REPORT_ID,
  widgetIds: [
    "ytd-ops-category",
    "ops-by-brand",
    "top-asins",
    "campaigns-drop",
    "search-ads-kpis",
  ],
  adTypes: ["search"],
  retailers: ["amazon"],
  deckMode: "combined",
  allyReportUrl: "",
  allyValidated: false,
  attachments: [],
  reportsFolderLinked: false,
  reportsFolderName: "",
  template: "default",
  hasTemplateMapping: false,
  additionalContext: "",
  recurringEnabled: false,
  cadence: "weekly",
  dayOfWeek: "Monday",
  dayOfMonth: "1",
  time: "08:00",
  timezone: "America/Los_Angeles",
  weekStart: "monday",
  subscribers: ["vj.w@commerceiq.ai", "customer.lead@kellanova.com"],
  version: 1,
  updatedAt: new Date().toISOString(),
};

export const SAMPLE_SLIDES = [
  {
    id: "s1",
    title: "Executive summary",
    takeaway:
      "OPS rose 20.7% WoW to $161.21M, led by salty snacking and accelerator:bfy.",
    evidence: ["Recorded driver", "Contribution"],
    flagged: false,
    checked: true,
  },
  {
    id: "s2",
    title: "Budget pacing",
    takeaway:
      "Search paced at 94% of plan; AI Goal Optimizer lowered bids on 12 campaigns.",
    evidence: ["Optimizer action"],
    flagged: true,
    checked: true,
  },
  {
    id: "s3",
    title: "Retailer breakdown",
    takeaway: "Amazon drove 78% of OPS; Walmart conversion improved 3.2 pts.",
    evidence: ["Possible cause"],
    flagged: false,
    checked: false,
  },
  {
    id: "s4",
    title: "Category performance",
    takeaway:
      "Salty snacking led growth (+12.4% WoW); crackers declined on share loss.",
    evidence: ["Contribution", "Share change"],
    flagged: false,
    checked: true,
  },
  {
    id: "s5",
    title: "Brand deep dive",
    takeaway:
      "Pringles and Cheez-It drove 61% of incremental OPS this week.",
    evidence: ["Recorded driver"],
    flagged: false,
    checked: true,
  },
  {
    id: "s6",
    title: "Traffic & conversion",
    takeaway:
      "Clicks up 8.1% WoW; CVR flat — growth is traffic-led, not conversion.",
    evidence: ["Funnel"],
    flagged: false,
    checked: true,
  },
  {
    id: "s7",
    title: "DSP overview",
    takeaway:
      "DSP ROAS held at 3.2x; reach expanded 14% with stable CPA.",
    evidence: ["Spend", "ROAS"],
    flagged: false,
    checked: true,
  },
  {
    id: "s8",
    title: "Keyword movers",
    takeaway:
      "12 branded terms gained share; 4 generic terms lost position after bid cuts.",
    evidence: ["Share of voice"],
    flagged: true,
    checked: false,
  },
  {
    id: "s9",
    title: "ASIN spotlight",
    takeaway:
      "Top 10 ASINs contributed 44% of OPS; 3 new ASINs entered the top 20.",
    evidence: ["Contribution"],
    flagged: false,
    checked: true,
  },
  {
    id: "s10",
    title: "Recommended actions",
    takeaway:
      "Reallocate $48K from under-paced generics to Pringles branded Search.",
    evidence: ["Optimizer action", "Possible cause"],
    flagged: false,
    checked: true,
  },
  {
    id: "s11",
    title: "Appendix · definitions",
    takeaway:
      "OPS, contribution, and pacing definitions used in this deck.",
    evidence: ["Reference"],
    flagged: false,
    checked: false,
  },
];

export type PresentationWidget = {
  id: string;
  title: string;
  kind: string;
  detail: string;
};

/** Default widgets for each saved report that can become presentation slides. */
export const REPORT_WIDGETS: Record<string, PresentationWidget[]> = {
  "wbr-amazon-core-ytd-trends": [
    {
      id: "ytd-ops-category",
      title: "YTD OPS By Category",
      kind: "Metrics and trend",
      detail:
        "OPS, average selling price, glance views, conversion, category cards, and the YTD trend.",
    },
    {
      id: "ops-by-brand",
      title: "OPS By Brand",
      kind: "Table",
      detail:
        "Brand and SKU rows for OPS, average selling price, and PO fill rate.",
    },
    {
      id: "top-asins",
      title: "Top ASINs",
      kind: "Table",
      detail:
        "Ranked ASINs with OPS, selling price, units ordered, shipped revenue, and units shipped.",
    },
    {
      id: "campaigns-drop",
      title: "Campaigns With Drop In Ad Spend",
      kind: "Filtered table",
      detail: "Campaigns with Ad Spend over $100, plus ROAS and iROAS.",
    },
    {
      id: "search-ads-kpis",
      title: "Top Search Ads KPIs",
      kind: "KPI cards",
      detail: "Ad Spend, Ad Sales, ROAS, iROAS, CPC, and Ad Conversions.",
    },
  ],
  "program-view": [
    {
      id: "program-overview",
      title: "Program overview",
      kind: "KPI cards",
      detail: "Program OPS, spend, and ROAS versus plan.",
    },
    {
      id: "program-retailers",
      title: "Retailer mix",
      kind: "Breakdown",
      detail: "Contribution by retailer for the current program period.",
    },
    {
      id: "program-actions",
      title: "Recommended actions",
      kind: "List",
      detail: "Priority actions for CSM and brand teams this cycle.",
    },
  ],
  "pk-retail-media": [
    {
      id: "rm-spend-sales",
      title: "Retail media spend & sales",
      kind: "Metrics and trend",
      detail: "Spend, ad sales, and ROAS trend for the period.",
    },
    {
      id: "rm-channel-mix",
      title: "Channel mix",
      kind: "Breakdown",
      detail: "Search, DSP, and display contribution to ad sales.",
    },
    {
      id: "rm-campaigns",
      title: "Top campaigns",
      kind: "Table",
      detail: "Highest-spend campaigns with ROAS and conversion.",
    },
  ],
  "pringles-snack-stacks": [
    {
      id: "brand-ops",
      title: "Brand OPS",
      kind: "KPI cards",
      detail: "OPS, units, and ASP for Pringles Snack Stacks.",
    },
    {
      id: "brand-asins",
      title: "ASIN performance",
      kind: "Table",
      detail: "Top ASINs by OPS and conversion for the brand.",
    },
    {
      id: "brand-content",
      title: "Content scorecard",
      kind: "Scorecard",
      detail: "Content completeness and rating signals by ASIN.",
    },
  ],
  "bfcm-weekly": [
    {
      id: "bfcm-pulse",
      title: "BFCM pulse",
      kind: "KPI cards",
      detail: "Week-over-week OPS, traffic, and ad spend during BFCM.",
    },
    {
      id: "bfcm-events",
      title: "Event windows",
      kind: "Timeline",
      detail: "Peak hours and day-part performance across the event.",
    },
    {
      id: "bfcm-campaigns",
      title: "Campaign movers",
      kind: "Table",
      detail: "Campaigns with the largest spend and ROAS swings.",
    },
  ],
  "category-health": [
    {
      id: "cat-health-score",
      title: "Category health score",
      kind: "Scorecard",
      detail: "Composite health across availability, content, and conversion.",
    },
    {
      id: "cat-share",
      title: "Share of category",
      kind: "Breakdown",
      detail: "Brand share of OPS within the tracked category.",
    },
    {
      id: "cat-gaps",
      title: "Gap opportunities",
      kind: "List",
      detail: "Availability and content gaps ranked by impact.",
    },
  ],
  "ad-efficiency": [
    {
      id: "eff-roas",
      title: "Efficiency overview",
      kind: "KPI cards",
      detail: "ROAS, CPC, CPA, and spend efficiency versus last period.",
    },
    {
      id: "eff-waste",
      title: "Spend waste",
      kind: "Table",
      detail: "Keywords and campaigns with high spend and weak return.",
    },
    {
      id: "eff-actions",
      title: "Bid recommendations",
      kind: "List",
      detail: "Suggested bid and budget moves from the optimizer.",
    },
  ],
  "asp-watchlist": [
    {
      id: "asp-trend",
      title: "ASP trend",
      kind: "Metrics and trend",
      detail: "Average selling price movement versus prior period.",
    },
    {
      id: "asp-skus",
      title: "SKU watchlist",
      kind: "Table",
      detail: "SKUs with the largest ASP drops or increases.",
    },
    {
      id: "asp-alerts",
      title: "Pricing alerts",
      kind: "List",
      detail: "Competitive and promo-driven ASP alerts to review.",
    },
  ],
  "share-of-voice": [
    {
      id: "sov-overview",
      title: "Share of voice overview",
      kind: "KPI cards",
      detail: "Branded and category SOV versus competitors.",
    },
    {
      id: "sov-keywords",
      title: "Keyword SOV movers",
      kind: "Table",
      detail: "Keywords gaining or losing share of voice this period.",
    },
    {
      id: "sov-competitors",
      title: "Competitor comparison",
      kind: "Breakdown",
      detail: "SOV split across key competitors in the category.",
    },
  ],
};

/** Extra widgets users can add beyond the selected report's defaults. */
export const ADDABLE_WIDGETS: PresentationWidget[] = [
  {
    id: "exec-summary-slide",
    title: "Executive summary",
    kind: "Narrative",
    detail: "AI-written summary slide synthesizing included widgets.",
  },
  {
    id: "budget-pacing",
    title: "Budget pacing",
    kind: "Metrics",
    detail: "Pacing versus plan with optimizer actions called out.",
  },
  {
    id: "dsp-overview",
    title: "DSP overview",
    kind: "KPI cards",
    detail: "DSP spend, reach, ROAS, and CPA for the period.",
  },
  {
    id: "recommended-actions",
    title: "Recommended actions",
    kind: "List",
    detail: "Prioritized next steps for the business review.",
  },
  {
    id: "appendix-definitions",
    title: "Appendix · definitions",
    kind: "Reference",
    detail: "Metric definitions used across the presentation.",
  },
];

export function getReportWidgets(reportId: string): PresentationWidget[] {
  return REPORT_WIDGETS[reportId] ?? REPORT_WIDGETS[DEFAULT_SOURCE_REPORT_ID];
}

export function getWidgetById(id: string): PresentationWidget | undefined {
  for (const widgets of Object.values(REPORT_WIDGETS)) {
    const match = widgets.find((widget) => widget.id === id);
    if (match) return match;
  }
  return ADDABLE_WIDGETS.find((widget) => widget.id === id);
}

/** @deprecated Prefer REPORT_WIDGETS / getReportWidgets */
export const PPT_SOURCE_REPORT = {
  title: "WBR - Amazon Core YTD Trends",
  href: "/reports/wbr-amazon-core-ytd-trends",
} as const;

/** @deprecated Prefer getReportWidgets */
export const PPT_WIDGETS = REPORT_WIDGETS[DEFAULT_SOURCE_REPORT_ID];

export const RUN_STEPS = [
  "Collecting data",
  "Writing takeaways",
  "Building slides",
  "Running checks",
  "Saving",
  "Delivering",
] as const;

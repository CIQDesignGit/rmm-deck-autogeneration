export type Metric = {
  id: string;
  label: string;
  value: string;
  change: number;
  selected?: boolean;
  /** Cost-like metrics where an increase is bad. */
  invertChangeColor?: boolean;
};

export type CategoryChip = {
  id: string;
  label: string;
  value: string;
  change: number;
  selected?: boolean;
};

export type ValueChange = {
  value: string;
  change: number | null;
};

export const METRICS: Metric[] = [
  { id: "ops", label: "OPS", value: "$161.21M", change: 20.71, selected: true },
  { id: "asp", label: "Average Selling Price", value: "$9.7", change: -1.92 },
  { id: "glance-views", label: "Glance Views", value: "19.98M", change: 19.95 },
  { id: "unit-conversion", label: "Unit Conversion", value: "83.19%", change: 15.09 },
  { id: "units-ordered", label: "Units Ordered", value: "16.62M", change: 23.17 },
  { id: "organic-sales", label: "Organic Sales", value: "$140.66M", change: 26.17 },
  { id: "organic-traffic", label: "Organic Traffic", value: "15.87M", change: 31.23 },
  { id: "pct-organic-traffic", label: "% Organic Traffic", value: "79.41%", change: 6.82 },
  { id: "organic-cvr", label: "Organic Conversion Rate", value: "94.39%", change: -1.67 },
  { id: "ctr", label: "CTR", value: "0.42%", change: 0.03 },
  { id: "pct-ad-sales", label: "% Ad Sales", value: "12.75%", change: 3.77 },
  { id: "cpa", label: "Cost Per Acquisition", value: "$4.53", change: -56.72 },
  { id: "clicks", label: "Clicks", value: "4.11M", change: -9.93 },
];

export const CATEGORIES: CategoryChip[] = [
  { id: "salty", label: "salty snacking", value: "$58.81M", change: 18.86 },
  {
    id: "bfy",
    label: "accelerator: bfy",
    value: "$55.21M",
    change: 13.68,
    selected: true,
  },
  { id: "tw", label: "accelerator: t&w", value: "$43.68M", change: 35.31 },
  { id: "food", label: "accelerator: food", value: "$2.38M", change: 32.4 },
  { id: "na", label: "na", value: "$1.13M", change: -20.5 },
];

export const SEARCH_ADS_KPIS: Metric[] = [
  { id: "ad-spend", label: "Ad Spend", value: "$7.07M", change: 42.05 },
  { id: "ad-sales", label: "Ad Sales", value: "$20.52M", change: -3.35 },
  { id: "roas", label: "ROAS", value: "$2.9", change: -32.08 },
  { id: "iroas", label: "iROAS", value: "$1.26", change: -10 },
  {
    id: "cpc",
    label: "CPC",
    value: "$1.72",
    change: 49.06,
    invertChangeColor: true,
  },
  { id: "ad-conversions", label: "Ad Conversions", value: "37.92%", change: -1.07 },
];

export const OPS_BY_BRAND_ROWS: Array<{
  brand: string;
  ops: ValueChange;
  asp: ValueChange;
  poFillRate: ValueChange;
}> = [
  {
    brand: "pringles",
    ops: { value: "$21.05M", change: 9.29 },
    asp: { value: "$11.3", change: 8.34 },
    poFillRate: { value: "64.02%", change: -34.68 },
  },
  {
    brand: "pop-tarts",
    ops: { value: "$15.22M", change: 50.74 },
    asp: { value: "$7.35", change: -13.02 },
    poFillRate: { value: "81.54%", change: -11.58 },
  },
  {
    brand: "eggo",
    ops: { value: "$6.97M", change: 6.99 },
    asp: { value: "$3.55", change: -0.28 },
    poFillRate: { value: "92.12%", change: -4.69 },
  },
  {
    brand: "special k",
    ops: { value: "$5.36M", change: 33.19 },
    asp: { value: "$11", change: 8.27 },
    poFillRate: { value: "86.03%", change: -8.97 },
  },
  {
    brand: "nutri-grain",
    ops: { value: "$4.05M", change: -7.74 },
    asp: { value: "$10.49", change: -9.26 },
    poFillRate: { value: "89.94%", change: -2.14 },
  },
  {
    brand: "pure organic",
    ops: { value: "$3.5M", change: 116.92 },
    asp: { value: "$13.29", change: -13.53 },
    poFillRate: { value: "89.43%", change: -5.02 },
  },
  {
    brand: "klg sandwich crackers",
    ops: { value: "$2.49M", change: 6.08 },
    asp: { value: "$17.93", change: 7.69 },
    poFillRate: { value: "81.27%", change: -10.8 },
  },
  {
    brand: "cheez-it",
    ops: { value: "$2.31M", change: 12.4 },
    asp: { value: "$9.12", change: 1.2 },
    poFillRate: { value: "88.1%", change: -3.4 },
  },
  {
    brand: "rxbar",
    ops: { value: "$1.88M", change: 22.1 },
    asp: { value: "$14.5", change: -2.1 },
    poFillRate: { value: "91.2%", change: -1.8 },
  },
  {
    brand: "frosted flakes",
    ops: { value: "$1.62M", change: -4.2 },
    asp: { value: "$6.8", change: 0.5 },
    poFillRate: { value: "93.4%", change: -2.6 },
  },
];

export const TOP_ASINS_ROWS: Array<{
  label: string;
  bold?: boolean;
  ops: ValueChange;
  asp: ValueChange;
  unitsOrdered: ValueChange;
  shippedRevenue: ValueChange;
  unitsShipped: ValueChange;
  aspCore: ValueChange;
}> = [
  {
    label: "Consolidated Total",
    bold: true,
    ops: { value: "$162.74M", change: 23.63 },
    asp: { value: "$9.56", change: -7.72 },
    unitsOrdered: { value: "17.02M", change: 33.91 },
    shippedRevenue: { value: "$158.4M", change: 22.1 },
    unitsShipped: { value: "16.8M", change: 31.2 },
    aspCore: { value: "$9.42", change: -6.9 },
  },
  {
    label: "salty snacking",
    ops: { value: "$60.55M", change: 19.5 },
    asp: { value: "$8.12", change: -4.2 },
    unitsOrdered: { value: "7.45M", change: 24.1 },
    shippedRevenue: { value: "$59.1M", change: 18.8 },
    unitsShipped: { value: "7.3M", change: 22.4 },
    aspCore: { value: "$8.05", change: -3.8 },
  },
  {
    label: "accelerator: bfy",
    ops: { value: "$56.5M", change: 21.55 },
    asp: { value: "$11.2", change: -2.1 },
    unitsOrdered: { value: "5.04M", change: 24.0 },
    shippedRevenue: { value: "$55.2M", change: 20.4 },
    unitsShipped: { value: "4.95M", change: 23.1 },
    aspCore: { value: "$11.05", change: -1.8 },
  },
  {
    label: "accelerator: t&w",
    ops: { value: "$42.04M", change: 38.64 },
    asp: { value: "$10.4", change: -5.5 },
    unitsOrdered: { value: "4.04M", change: 46.2 },
    shippedRevenue: { value: "$41.0M", change: 36.8 },
    unitsShipped: { value: "3.95M", change: 44.1 },
    aspCore: { value: "$10.2", change: -4.9 },
  },
  {
    label: "accelerator: food",
    ops: { value: "$2.33M", change: 33.25 },
    asp: { value: "$7.8", change: 1.2 },
    unitsOrdered: { value: "298.7K", change: 31.5 },
    shippedRevenue: { value: "$2.28M", change: 32.0 },
    unitsShipped: { value: "292K", change: 30.1 },
    aspCore: { value: "$7.7", change: 1.0 },
  },
  {
    label: "na",
    ops: { value: "$1.32M", change: -45.17 },
    asp: { value: "$6.4", change: -12.3 },
    unitsOrdered: { value: "206K", change: -38.2 },
    shippedRevenue: { value: "$1.25M", change: -44.0 },
    unitsShipped: { value: "198K", change: -37.1 },
    aspCore: { value: "$6.3", change: -11.8 },
  },
  {
    label: "Uncategorised",
    ops: { value: "NA", change: null },
    asp: { value: "NA", change: null },
    unitsOrdered: { value: "NA", change: null },
    shippedRevenue: { value: "NA", change: null },
    unitsShipped: { value: "NA", change: null },
    aspCore: { value: "NA", change: null },
  },
];

export const CAMPAIGN_DROP_ROWS: Array<{
  campaign: string;
  bold?: boolean;
  adSpend: ValueChange;
  roas: ValueChange;
  iroas: ValueChange;
}> = [
  {
    campaign: "Consolidated Total",
    bold: true,
    adSpend: { value: "$7.07M", change: 89.14 },
    roas: { value: "$2.9", change: -32.08 },
    iroas: { value: "$1.26", change: -11.89 },
  },
  {
    campaign: "KNSH_PWS_AZSH_MULTI_BRAND_SP_01",
    adSpend: { value: "$549.12", change: -99.12 },
    roas: { value: "$4.8", change: 508.33 },
    iroas: { value: "$2.1", change: 120.4 },
  },
  {
    campaign: "KNSH_PWS_AZSH_PRINGLES_SP_CORE",
    adSpend: { value: "$412.55", change: -99.05 },
    roas: { value: "$3.2", change: -18.4 },
    iroas: { value: "$1.4", change: -9.2 },
  },
  {
    campaign: "KNSH_PWS_AZSH_EGGO_SP_YTD",
    adSpend: { value: "$298.4", change: -98.88 },
    roas: { value: "$5.1", change: 220.5 },
    iroas: { value: "$2.4", change: 88.1 },
  },
  {
    campaign: "KNSH_PWS_AZSH_SPECIALK_SP_BRAND",
    adSpend: { value: "$221.9", change: -99.21 },
    roas: { value: "$1.8", change: -42.3 },
    iroas: { value: "$0.9", change: -28.6 },
  },
  {
    campaign: "KNSH_PWS_AZSH_NUTRI_SP_CATEGORY",
    adSpend: { value: "$176.3", change: -98.74 },
    roas: { value: "$2.4", change: 15.2 },
    iroas: { value: "$1.1", change: -4.5 },
  },
  {
    campaign: "KNSH_PWS_AZSH_CHEEZIT_SP_PROMO",
    adSpend: { value: "$109.8", change: -99.34 },
    roas: { value: "$6.2", change: 340.1 },
    iroas: { value: "$2.8", change: 155.0 },
  },
];

export const NAV_SECTIONS = [
  {
    label: "MY WORKSPACE",
    items: [
      { label: "Command Center", icon: "layout-dashboard" },
      { label: "Business Overview", icon: "bar-chart-3" },
      { label: "Recommendations", icon: "sparkles" },
      { label: "Agentspace", icon: "bot" },
      { label: "News Feed & Alerts", icon: "newspaper", badge: "NEW" },
      { label: "BFCM Sales 2026", icon: "trending-up" },
      {
        label: "Reports",
        icon: "file-text",
        badge: "NEW",
        active: true,
        href: "/",
      },
    ],
  },
  {
    label: "STRATEGY & PLANNING",
    items: [{ label: "Category Leaderboard", icon: "trophy" }],
  },
  {
    label: "DIGITAL SHELF",
    items: [
      { label: "Market Insights", icon: "globe" },
      { label: "Reviews & Rating", icon: "star" },
      { label: "Price War", icon: "swords" },
      { label: "Content Scorecard", icon: "clipboard-check" },
    ],
  },
] as const;

/** Weekly OPS series approximating the screenshot chart shape. */
export const CHART_SERIES = {
  weeks: [
    "28 Dec",
    "01 Feb",
    "08 Mar",
    "12 Apr",
    "17 May",
    "21 Jun",
    "26 Jul",
    "30 Aug",
    "04 Oct",
    "08 Nov",
  ],
  current: [1.55, 1.62, 1.7, 1.78, 1.9, 1.95, 1.88, 2.05, 2.15, 2.28],
  compare: [1.35, 1.4, 1.48, 1.52, 1.6, 1.65, 1.58, 1.72, 1.8, 1.9],
};

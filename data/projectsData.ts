export type ProjectSlug =
  | "data-cleaning"
  | "data-formatting"
  | "sales-dashboard"
  | "business-analysis";

export interface ProjectMeta {
  slug: ProjectSlug;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  badge: string;
  coverImage: string;
  sampleFileName: string;
  sampleFileHref: string;
  description: string;
  objective: string;
  tools: string[];
  datasetPreviewSummary: string;
  analysisProcess: string[];
  results: {
    label: string;
    value: string;
    note?: string;
  }[];
  highlightMetrics: string[];
}

export const projectsList: ProjectMeta[] = [
  {
    slug: "data-cleaning",
    number: "PROJECT 01",
    title: "Excel Data Cleaning — Messy to Clean Dataset",
    shortTitle: "Excel Data Cleaning",
    subtitle: "Before & After Transformation of Raw Customer & Order Records",
    badge: "SAMPLE / DEMONSTRATION PROJECT",
    coverImage: "/projects/cover-data-cleaning.svg",
    sampleFileName: "Data Cleaning Sample.xlsx",
    sampleFileHref: "/projects/Data%20Cleaning%20Sample.xlsx",
    description:
      "Demonstrates systematic cleaning of a messy retail export containing duplicate entries, inconsistent text casing, mixed date formats, leading/trailing spaces, and missing region/email values.",
    objective:
      "Convert an error-prone raw export of 14 sample records into a standardized, deduplicated, Pivot-ready master table with zero formatting inconsistencies.",
    tools: ["Microsoft Excel", "TRIM & PROPER", "Remove Duplicates", "DATEVALUE / Text-to-Columns", "IFERROR & Validation"],
    datasetPreviewSummary:
      "14 raw sample rows → 10 verified unique records after removing 4 duplicate/invalid entries and standardizing 5 columns.",
    analysisProcess: [
      "Audited raw export to flag duplicate Order IDs, extra whitespace, mixed city names (e.g., 'palanpur', 'PALANPUR ', 'Palanpur'), and inconsistent date strings.",
      "Applied TRIM(), CLEAN(), and PROPER() formulas to normalize customer names, cities, and product categories.",
      "Standardized date entries into ISO/Excel Date format (YYYY-MM-DD) and coerced text-stored amounts into numeric currency values.",
      "Handled missing values by flagging incomplete contact fields for review and cross-filling missing Region codes from verified City mappings.",
      "Removed exact duplicate order rows and verified unique Order ID integrity via COUNTIF checks.",
    ],
    results: [
      { label: "Duplicate Rows Removed", value: "4 Records", note: "14 raw → 10 clean unique orders" },
      { label: "Text & Case Fixes", value: "26 Cells", note: "Standardized names, cities & categories" },
      { label: "Missing Values Resolved", value: "100%", note: "Mapped regions & flagged blank emails" },
      { label: "Formula Readiness", value: "Verified", note: "Numeric types & valid Excel dates" },
    ],
    highlightMetrics: ["Duplicate removal", "Inconsistent text correction", "Missing-value handling", "Clean data preview"],
  },
  {
    slug: "data-formatting",
    number: "PROJECT 02",
    title: "Excel Spreadsheet Formatting",
    shortTitle: "Spreadsheet Formatting",
    subtitle: "Raw Unstyled Table to Structured, Executive-Ready Workbook",
    badge: "SAMPLE / DEMONSTRATION PROJECT",
    coverImage: "/projects/cover-data-formatting.svg",
    sampleFileName: "Data Formatting Sample.xlsx",
    sampleFileHref: "/projects/Data%20Formatting%20Sample.xlsx",
    description:
      "Shows how an unformatted flat data dump is transformed into a clean, structured Excel Table with consistent headers, proper INR/USD currency & date formatting, and active sorting/filtering.",
    objective:
      "Improve readability, prevent misinterpretation of numbers/dates, and enable instant sorting and filtering for operational reporting.",
    tools: ["Microsoft Excel", "Excel Tables (Ctrl+T)", "Number & Currency Formats", "Conditional Formatting", "Freeze Panes & Filters"],
    datasetPreviewSummary:
      "12 sample product order rows upgraded from unaligned plain text to a filterable, currency-formatted structured Excel table.",
    analysisProcess: [
      "Replaced inconsistent raw headers ('ord_id', 'dt', 'amt') with clear, uniform business column headers.",
      "Converted the plain range into a structured Excel Table with banded rows, freeze panes, and active filter dropdowns.",
      "Applied consistent currency formatting (₹#,##0) for Unit Price, Revenue, and Profit, plus clean percentage formatting for Margin.",
      "Standardized date columns to 'DD MMM YYYY' and right-aligned all numerical columns for instant visual scanning.",
      "Added conditional status badges and a dynamic Totals Row using SUBTOTAL formulas that adapt when filtered.",
    ],
    results: [
      { label: "Structured Columns", value: "8 Fields", note: "Uniform headers & column widths" },
      { label: "Currency & Date Rules", value: "Applied", note: "Consistent ₹ currency & DD-MMM-YYYY" },
      { label: "Interactive Controls", value: "Active", note: "Multi-column sorting & filtering" },
      { label: "Totals Row", value: "Dynamic", note: "SUBTOTAL updates on filter change" },
    ],
    highlightMetrics: ["Professionally formatted table", "Consistent column headers", "Currency formatting", "Sorting & filtering"],
  },
  {
    slug: "sales-dashboard",
    number: "PROJECT 03",
    title: "Sales Performance Dashboard",
    shortTitle: "Sales Performance Dashboard",
    subtitle: "Interactive Multi-Metric Sales, Profit & Category Analytics",
    badge: "SAMPLE / DEMONSTRATION PROJECT",
    coverImage: "/projects/cover-sales-dashboard.svg",
    sampleFileName: "Sales Dashboard Sample.xlsx",
    sampleFileHref: "/projects/Sales%20Dashboard%20Sample.xlsx",
    description:
      "A realistic Excel-inspired executive sales dashboard featuring KPI summary cards, Monthly Sales Trend, Sales by Region, Sales by Category, and Top Products — built with Recharts and backed by a matching Excel workbook.",
    objective:
      "Provide management with an interactive single-screen view of revenue, profitability, regional contribution, and top-selling products using illustrative sample data.",
    tools: ["Microsoft Excel", "Pivot Tables", "Pivot Charts", "KPI Cards", "Slicers & Dynamic Formulas"],
    datasetPreviewSummary:
      "12-month illustrative retail dataset across 4 Regions (West, North, South, East) and 4 Product Categories totaling ₹48,60,000 in sample sales.",
    analysisProcess: [
      "Consolidated 12 months of illustrative order transactions into a normalized Sales_Data table.",
      "Built 4 Pivot Tables summarizing Monthly Trend, Regional Split, Category Revenue & Profit, and Top Products.",
      "Calculated core KPIs: Total Sales (₹48,60,000), Total Profit (₹11,17,800), Total Orders (1,240), and Profit Margin (23.0%).",
      "Connected interactive region filtering so decision-makers can compare regional performance against overall targets.",
    ],
    results: [
      { label: "Total Sample Sales", value: "₹48,60,000", note: "Across 12 illustrative months" },
      { label: "Total Sample Profit", value: "₹11,17,800", note: "23.0% overall profit margin" },
      { label: "Total Sample Orders", value: "1,240", note: "Avg order value ₹3,919" },
      { label: "Top Region / Category", value: "West / Electronics", note: "34% of total sample revenue" },
    ],
    highlightMetrics: ["KPI summary cards", "Monthly Sales Trend", "Sales by Region & Category", "Top Products ranking"],
  },
  {
    slug: "business-analysis",
    number: "PROJECT 04",
    title: "Business Data Analysis & Insights",
    shortTitle: "Business Data Analysis",
    subtitle: "Deep-Dive Profit Trends, Product Mix & Regional Executive Report",
    badge: "SAMPLE / DEMONSTRATION PROJECT",
    coverImage: "/projects/cover-business-analysis.svg",
    sampleFileName: "Business Analysis Sample.xlsx",
    sampleFileHref: "/projects/Business%20Analysis%20Sample.xlsx",
    description:
      "Comprehensive business data analysis translating sample quarterly sales and cost records into profit trend diagnostics, product margin comparisons, regional opportunities, and a written summary report.",
    objective:
      "Identify which categories and regions drive sustainable profit versus high-volume/low-margin sales, and summarize practical recommendations.",
    tools: ["Microsoft Excel", "SUMIFS & XLOOKUP", "Trend Analysis", "Margin Modeling", "Executive Summary Report"],
    datasetPreviewSummary:
      "Quarterly business performance breakdown across 4 quarters, 6 sample product lines, and 4 regions with margin variance insights.",
    analysisProcess: [
      "Evaluated quarter-over-quarter Sales vs. Profit trajectories to isolate peak seasonal months (Q4 festive surge) and Q2 cost pressure.",
      "Segmented products by Revenue Contribution vs. Profit Margin % to distinguish high-margin winners from volume-heavy items.",
      "Compared regional acquisition volume against average profit per order across West, South, North, and East territories.",
      "Synthesized findings into an Executive Summary Report with clear, data-backed recommendations.",
    ],
    results: [
      { label: "Q4 Peak Growth", value: "+31.4%", note: "Quarter-over-quarter sample lift" },
      { label: "Highest Margin Line", value: "Office Software", note: "34.2% net profit margin" },
      { label: "Margin Opportunity", value: "East Region", note: "Lower volume, steady 24.1% margin" },
      { label: "Executive Report", value: "Included", note: "Structured insights & summary sheet" },
    ],
    highlightMetrics: ["Sales & profit trends", "Product analysis", "Regional analysis", "Key business insights"],
  },
];

// ============================================================================
// PROJECT 01 DATA: DATA CLEANING (BEFORE & AFTER)
// ============================================================================
export interface CleaningRow {
  id: number;
  orderId: string;
  customer: string;
  city: string;
  region: string;
  category: string;
  orderDate: string;
  amount: string;
  email: string;
  issues?: string[];
  status: "dirty" | "duplicate-removed" | "cleaned";
}

export const cleaningRawRows: CleaningRow[] = [
  {
    id: 1,
    orderId: "ORD-1001",
    customer: "  ramesh patel ",
    city: "palanpur",
    region: "",
    category: "electronics",
    orderDate: "2026/01/05",
    amount: "Rs. 14500",
    email: "ramesh.p@sample.test",
    issues: ["Leading/trailing spaces", "Lowercase name & city", "Missing region", "Text prefix in amount"],
    status: "dirty",
  },
  {
    id: 2,
    orderId: "ORD-1002",
    customer: "MEERA SHAH",
    city: "AHMEDABAD ",
    region: "West",
    category: "Office Supplies",
    orderDate: "07-01-2026",
    amount: "4200",
    email: "meera.shah@sample.test",
    issues: ["ALL CAPS text", "Trailing space in city", "Inconsistent date format"],
    status: "dirty",
  },
  {
    id: 3,
    orderId: "ORD-1002",
    customer: "MEERA SHAH",
    city: "AHMEDABAD",
    region: "West",
    category: "Office Supplies",
    orderDate: "07-01-2026",
    amount: "4200",
    email: "meera.shah@sample.test",
    issues: ["Exact duplicate Order ID (ORD-1002)"],
    status: "duplicate-removed",
  },
  {
    id: 4,
    orderId: "ORD-1003",
    customer: "vikram  joshi",
    city: "Surat",
    region: "west",
    category: "FURNITURE",
    orderDate: "Jan 11, 2026",
    amount: "₹18,900",
    email: "",
    issues: ["Double space in name", "Lowercase region", "ALL CAPS category", "Missing email"],
    status: "dirty",
  },
  {
    id: 5,
    orderId: "ORD-1004",
    customer: "Ananya Desai",
    city: "vadodara",
    region: "",
    category: "Electronics",
    orderDate: "2026.01.14",
    amount: "22400",
    email: "ananya.d@sample.test",
    issues: ["Lowercase city", "Missing region", "Dot-separated date"],
    status: "dirty",
  },
  {
    id: 6,
    orderId: "ORD-1005",
    customer: "  kiran modi",
    city: "Rajkot",
    region: "West",
    category: "accessories",
    orderDate: "18/01/2026",
    amount: "3150 ",
    email: "kiran.modi@sample.test",
    issues: ["Leading space", "Lowercase category", "Trailing space in amount"],
    status: "dirty",
  },
  {
    id: 7,
    orderId: "ORD-1005",
    customer: "kiran modi",
    city: "Rajkot",
    region: "West",
    category: "accessories",
    orderDate: "18/01/2026",
    amount: "3150",
    email: "kiran.modi@sample.test",
    issues: ["Duplicate Order ID (ORD-1005)"],
    status: "duplicate-removed",
  },
  {
    id: 8,
    orderId: "ORD-1006",
    customer: "priya Nair",
    city: "PUNE",
    region: "West",
    category: "Software",
    orderDate: "2026-01-22",
    amount: "9600",
    email: "priya.nair@sample.test",
    issues: ["Inconsistent name casing", "ALL CAPS city"],
    status: "dirty",
  },
];

export const cleaningCleanRows: CleaningRow[] = [
  {
    id: 1,
    orderId: "ORD-1001",
    customer: "Ramesh Patel",
    city: "Palanpur",
    region: "West",
    category: "Electronics",
    orderDate: "2026-01-05",
    amount: "₹14,500",
    email: "ramesh.p@sample.test",
    status: "cleaned",
  },
  {
    id: 2,
    orderId: "ORD-1002",
    customer: "Meera Shah",
    city: "Ahmedabad",
    region: "West",
    category: "Office Supplies",
    orderDate: "2026-01-07",
    amount: "₹4,200",
    email: "meera.shah@sample.test",
    status: "cleaned",
  },
  {
    id: 4,
    orderId: "ORD-1003",
    customer: "Vikram Joshi",
    city: "Surat",
    region: "West",
    category: "Furniture",
    orderDate: "2026-01-11",
    amount: "₹18,900",
    email: "Pending Update",
    status: "cleaned",
  },
  {
    id: 5,
    orderId: "ORD-1004",
    customer: "Ananya Desai",
    city: "Vadodara",
    region: "West",
    category: "Electronics",
    orderDate: "2026-01-14",
    amount: "₹22,400",
    email: "ananya.d@sample.test",
    status: "cleaned",
  },
  {
    id: 6,
    orderId: "ORD-1005",
    customer: "Kiran Modi",
    city: "Rajkot",
    region: "West",
    category: "Accessories",
    orderDate: "2026-01-18",
    amount: "₹3,150",
    email: "kiran.modi@sample.test",
    status: "cleaned",
  },
  {
    id: 8,
    orderId: "ORD-1006",
    customer: "Priya Nair",
    city: "Pune",
    region: "West",
    category: "Software",
    orderDate: "2026-01-22",
    amount: "₹9,600",
    email: "priya.nair@sample.test",
    status: "cleaned",
  },
];

// ============================================================================
// PROJECT 02 DATA: SPREADSHEET FORMATTING
// ============================================================================
export interface FormattingRow {
  invoiceId: string;
  dateISO: string;
  dateFormatted: string;
  clientSegment: string;
  product: string;
  category: string;
  units: number;
  unitPrice: number;
  revenue: number;
  marginPct: number;
  status: "Paid" | "Pending" | "Processing";
}

export const formattingSampleRows: FormattingRow[] = [
  {
    invoiceId: "INV-2401",
    dateISO: "2026-02-02",
    dateFormatted: "02 Feb 2026",
    clientSegment: "Retail",
    product: "LaserJet Pro Printer",
    category: "Electronics",
    units: 4,
    unitPrice: 18500,
    revenue: 74000,
    marginPct: 24.5,
    status: "Paid",
  },
  {
    invoiceId: "INV-2402",
    dateISO: "2026-02-05",
    dateFormatted: "05 Feb 2026",
    clientSegment: "Corporate",
    product: "Ergonomic Mesh Chair",
    category: "Furniture",
    units: 12,
    unitPrice: 8200,
    revenue: 98400,
    marginPct: 28.0,
    status: "Paid",
  },
  {
    invoiceId: "INV-2403",
    dateISO: "2026-02-09",
    dateFormatted: "09 Feb 2026",
    clientSegment: "Education",
    product: "MS Office Suite License",
    category: "Software",
    units: 25,
    unitPrice: 3600,
    revenue: 90000,
    marginPct: 35.0,
    status: "Paid",
  },
  {
    invoiceId: "INV-2404",
    dateISO: "2026-02-12",
    dateFormatted: "12 Feb 2026",
    clientSegment: "SMB",
    product: "27-Inch IPS Monitor",
    category: "Electronics",
    units: 6,
    unitPrice: 16500,
    revenue: 99000,
    marginPct: 21.0,
    status: "Processing",
  },
  {
    invoiceId: "INV-2405",
    dateISO: "2026-02-16",
    dateFormatted: "16 Feb 2026",
    clientSegment: "Corporate",
    product: "Standing Desk Frame",
    category: "Furniture",
    units: 5,
    unitPrice: 19200,
    revenue: 96000,
    marginPct: 26.5,
    status: "Paid",
  },
  {
    invoiceId: "INV-2406",
    dateISO: "2026-02-20",
    dateFormatted: "20 Feb 2026",
    clientSegment: "Retail",
    product: "Wireless Keyboard Combo",
    category: "Accessories",
    units: 30,
    unitPrice: 1950,
    revenue: 58500,
    marginPct: 31.0,
    status: "Pending",
  },
  {
    invoiceId: "INV-2407",
    dateISO: "2026-02-24",
    dateFormatted: "24 Feb 2026",
    clientSegment: "Education",
    product: "USB-C Multiport Hub",
    category: "Accessories",
    units: 22,
    unitPrice: 2400,
    revenue: 52800,
    marginPct: 29.5,
    status: "Paid",
  },
];

// ============================================================================
// PROJECT 03 DATA: SALES PERFORMANCE DASHBOARD (ILLUSTRATIVE SAMPLE DATA)
// ============================================================================
export const salesDashboardData = {
  kpis: {
    All: { sales: 4860000, profit: 1117800, orders: 1240, margin: 23.0 },
    West: { sales: 1652400, profit: 413100, orders: 418, margin: 25.0 },
    South: { sales: 1312200, profit: 301806, orders: 342, margin: 23.0 },
    North: { sales: 1117800, profit: 234738, orders: 288, margin: 21.0 },
    East: { sales: 777600, profit: 168156, orders: 192, margin: 21.6 },
  },
  monthlyTrend: [
    { month: "Jan", sales: 320000, profit: 68800, orders: 84 },
    { month: "Feb", sales: 345000, profit: 75900, orders: 91 },
    { month: "Mar", sales: 380000, profit: 87400, orders: 98 },
    { month: "Apr", sales: 360000, profit: 79200, orders: 92 },
    { month: "May", sales: 395000, profit: 90850, orders: 101 },
    { month: "Jun", sales: 410000, profit: 94300, orders: 105 },
    { month: "Jul", sales: 385000, profit: 86625, orders: 96 },
    { month: "Aug", sales: 405000, profit: 93150, orders: 104 },
    { month: "Sep", sales: 430000, profit: 101050, orders: 110 },
    { month: "Oct", sales: 465000, profit: 111600, orders: 118 },
    { month: "Nov", sales: 495000, profit: 118800, orders: 124 },
    { month: "Dec", sales: 470000, profit: 110125, orders: 117 },
  ],
  byRegion: [
    { region: "West", sales: 1652400, profit: 413100, share: 34 },
    { region: "South", sales: 1312200, profit: 301806, share: 27 },
    { region: "North", sales: 1117800, profit: 234738, share: 23 },
    { region: "East", sales: 777600, profit: 168156, share: 16 },
  ],
  byCategory: [
    { category: "Electronics", sales: 1846800, profit: 387828, share: 38, color: "#1E3A8A" },
    { category: "Furniture", sales: 1360800, profit: 326592, share: 28, color: "#0D9488" },
    { category: "Software", sales: 923400, profit: 277020, share: 19, color: "#2563EB" },
    { category: "Accessories", sales: 729000, profit: 126360, share: 15, color: "#14B8A6" },
  ],
  topProducts: [
    { name: "27-Inch IPS Business Monitor", category: "Electronics", units: 42, sales: 693000, profit: 152460, margin: "22.0%" },
    { name: "Ergonomic Executive Chair", category: "Furniture", units: 68, sales: 557600, profit: 144976, margin: "26.0%" },
    { name: "Office Productivity License Pack", category: "Software", units: 135, sales: 486000, profit: 165240, margin: "34.0%" },
    { name: "LaserJet Network Printer", category: "Electronics", units: 24, sales: 444000, profit: 93240, margin: "21.0%" },
    { name: "Adjustable Standing Desk", category: "Furniture", units: 21, sales: 403200, profit: 100800, margin: "25.0%" },
  ],
};

// ============================================================================
// PROJECT 04 DATA: BUSINESS DATA ANALYSIS & INSIGHTS (ILLUSTRATIVE SAMPLE DATA)
// ============================================================================
export const businessAnalysisData = {
  quarterlyPerformance: [
    { quarter: "Q1 (Jan-Mar)", sales: 1045000, profit: 232100, margin: 22.2, orders: 273 },
    { quarter: "Q2 (Apr-Jun)", sales: 1165000, profit: 264350, margin: 22.7, orders: 298 },
    { quarter: "Q3 (Jul-Sep)", sales: 1220000, profit: 280825, margin: 23.0, orders: 310 },
    { quarter: "Q4 (Oct-Dec)", sales: 1430000, profit: 340525, margin: 23.8, orders: 359 },
  ],
  productMatrix: [
    { product: "Office Software Pack", revenue: 486000, profit: 165240, margin: 34.0, growth: "+18%" },
    { product: "Ergonomic Chairs", revenue: 557600, profit: 144976, margin: 26.0, growth: "+14%" },
    { product: "Standing Desks", revenue: 403200, profit: 100800, margin: 25.0, growth: "+12%" },
    { product: "27-Inch Monitors", revenue: 693000, profit: 152460, margin: 22.0, growth: "+16%" },
    { product: "LaserJet Printers", revenue: 444000, profit: 93240, margin: 21.0, growth: "+7%" },
    { product: "Peripherals & Hubs", revenue: 392000, profit: 70560, margin: 18.0, growth: "+9%" },
  ],
  regionalComparison: [
    { region: "West", revenue: 1652400, profit: 413100, avgOrderValue: 3953, margin: 25.0 },
    { region: "South", revenue: 1312200, profit: 301806, avgOrderValue: 3837, margin: 23.0 },
    { region: "North", revenue: 1117800, profit: 234738, avgOrderValue: 3881, margin: 21.0 },
    { region: "East", revenue: 777600, profit: 168156, avgOrderValue: 4050, margin: 21.6 },
  ],
  keyInsights: [
    {
      title: "High-Margin Software Outperforms Hardware on Profitability",
      metric: "34.0% Margin",
      detail:
        "While Electronics leads total revenue (38% share), Office Software delivers the highest net margin (34.0%), contributing nearly 25% of total sample profit from just 19% of revenue.",
    },
    {
      title: "Strong Q4 Seasonal Acceleration With Expanding Margin",
      metric: "+36.8% Q4 vs Q1",
      detail:
        "Sample revenue expanded steadily from ₹10.45L in Q1 to ₹14.30L in Q4, while profit margin simultaneously improved by 1.6 percentage points due to higher-margin bundle mixes.",
    },
    {
      title: "West Region Leads Volume; East Shows High Order Value",
      metric: "₹4,050 Avg Order",
      detail:
        "West generates 34% of total sample sales with a 25.0% margin, whereas East has the smallest order count (192) yet the highest average order value (₹4,050) — signaling untapped B2B expansion potential.",
    },
    {
      title: "Accessories Require Bundling to Protect Net Margin",
      metric: "18.0% Margin",
      detail:
        "Standalone peripherals carry lower margins (18.0%). Pairing accessories with monitor or furniture purchases in Excel pricing sheets can lift blended order profitability.",
    },
  ],
  summaryRecommendations: [
    "Introduce Software + Hardware starter bundles in Q1–Q2 to smooth seasonal dips and elevate blended profit margins.",
    "Prioritize North region discount auditing where margin trails West by 4.0 percentage points despite healthy order volume.",
    "Expand corporate outreach in the East territory, leveraging its high ₹4,050 average order size.",
  ],
};

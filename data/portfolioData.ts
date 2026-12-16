export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  features: string[];
  deliverables: string[];
  idealFor: string;
  relatedProjectSlug: string;
  iconName: "sparkles" | "table" | "barChart" | "trendingUp";
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "blue" | "cyan" | "purple";
  items: {
    name: string;
    detail: string;
    iconName: string;
  }[];
}

export interface TeachingCardItem {
  id: string;
  title: string;
  description: string;
  topics: string[];
  iconName: "monitor" | "fileSpreadsheet" | "globe" | "cpu";
}

export const heroIndicators = [
  "Excel Analysis",
  "Data Organization",
  "Dashboards & Visualization",
  "Computer Training",
];

export const aboutInfoCards = [
  { label: "Current Role", value: "Computer Faculty", iconName: "briefcase" },
  { label: "Organization", value: "IANT Palanpur", iconName: "building" },
  { label: "Since", value: "April 2022", iconName: "calendar" },
  { label: "Focus", value: "Excel & Data Analytics", iconName: "barChart" },
];

export const aboutParagraphs = [
  "I'm Gautam Parmar, a Computer Faculty at IANT Palanpur since April 2022. With over four years of teaching experience, I have trained students in computer fundamentals, MS Office, Excel, internet basics and introductory AI.",
  "My journey in teaching has built a strong foundation in practical computer skills, communication and technical knowledge. I am now focused on Excel-based data analysis, reporting and visualization to solve practical data problems.",
];

export const servicesData: ServiceItem[] = [
  {
    id: "excel-data-cleaning",
    number: "SERVICE 01",
    title: "EXCEL DATA CLEANING",
    shortTitle: "Excel Data Cleaning",
    description:
      "Transform messy, unorganized exports and raw spreadsheets into reliable, analysis-ready datasets.",
    features: [
      "Remove duplicate records",
      "Fix inconsistent values",
      "Clean messy spreadsheets",
      "Organize raw data",
    ],
    deliverables: [
      "Deduplicated master worksheet with audit log",
      "Standardized text casing, dates, and numeric types",
      "Structured columns ready for Pivot Tables and formulas",
    ],
    idealFor:
      "Businesses with exported CRM logs, messy sales sheets, or multi-source spreadsheets.",
    relatedProjectSlug: "data-cleaning",
    iconName: "sparkles",
  },
  {
    id: "spreadsheet-formatting",
    number: "SERVICE 02",
    title: "SPREADSHEET FORMATTING",
    shortTitle: "Spreadsheet Formatting",
    description:
      "Upgrade plain raw tables into clear, readable, professionally structured Excel workbooks.",
    features: [
      "Professional Excel formatting",
      "Tables and filters",
      "Currency and date formatting",
      "Structured spreadsheets",
    ],
    deliverables: [
      "Excel Tables with active sorting, filtering, and freeze panes",
      "Consistent typography, column widths, and number/currency formats",
      "Conditional formatting rules to spotlight key figures",
    ],
    idealFor:
      "Teams needing clean weekly trackers, inventory logs, or presentation-ready sheets.",
    relatedProjectSlug: "data-formatting",
    iconName: "table",
  },
  {
    id: "excel-dashboards",
    number: "SERVICE 03",
    title: "EXCEL DASHBOARDS",
    shortTitle: "Excel Dashboards",
    description:
      "Design interactive executive dashboards that surface KPIs, trends, and category performance at a glance.",
    features: [
      "KPI cards",
      "Pivot Tables",
      "Pivot Charts",
      "Sales performance dashboards",
      "Data visualization",
    ],
    deliverables: [
      "Interactive KPI summary cards (Sales, Profit, Orders, Margin)",
      "Dynamic Pivot Tables and linked Pivot Charts",
      "Clear visual layout built for quick decision-making",
    ],
    idealFor:
      "Decision-makers who want visual clarity without complex BI software overhead.",
    relatedProjectSlug: "sales-dashboard",
    iconName: "barChart",
  },
  {
    id: "data-analysis-reporting",
    number: "SERVICE 04",
    title: "DATA ANALYSIS & REPORTING",
    shortTitle: "Data Analysis & Reporting",
    description:
      "Analyze business datasets to uncover profit drivers, seasonal trends, and actionable insights.",
    features: [
      "Sales analysis",
      "Profit analysis",
      "Trend analysis",
      "Business summaries",
      "Professional Excel reports",
    ],
    deliverables: [
      "Category, product, and regional performance breakdowns",
      "Trend and margin comparison tables with formula verification",
      "Clear written executive summary of key findings",
    ],
    idealFor:
      "Organizations seeking clear monthly performance reviews and profit insights.",
    relatedProjectSlug: "business-analysis",
    iconName: "trendingUp",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "excel",
    title: "EXCEL",
    subtitle: "Core spreadsheet engineering & reporting",
    accent: "blue",
    items: [
      {
        name: "Microsoft Excel",
        detail: "Structured workbooks, tables, validation & formatting",
        iconName: "fileSpreadsheet",
      },
      {
        name: "Excel Formulas",
        detail: "SUMIFS, COUNTIFS, XLOOKUP/VLOOKUP, IF, TEXT & Date logic",
        iconName: "functionSquare",
      },
      {
        name: "Pivot Tables",
        detail: "Multi-dimensional aggregation, grouping & calculated fields",
        iconName: "table2",
      },
      {
        name: "Pivot Charts",
        detail: "Dynamic bar, line, and category charts linked to data",
        iconName: "barChart3",
      },
      {
        name: "Excel Reporting",
        detail: "Automated summary sheets and clean print-ready reports",
        iconName: "fileCheck",
      },
      {
        name: "Dashboard Creation",
        detail: "KPI cards, slicers, and executive performance layouts",
        iconName: "layoutDashboard",
      },
    ],
  },
  {
    id: "data-analysis",
    title: "DATA ANALYSIS",
    subtitle: "Turning raw records into clear insights",
    accent: "cyan",
    items: [
      {
        name: "Data Cleaning",
        detail: "Deduplication, whitespace trimming, standardization & null handling",
        iconName: "sparkles",
      },
      {
        name: "Data Organization",
        detail: "Consistent schemas, clean headers & relational lookup structure",
        iconName: "layers",
      },
      {
        name: "Data Analysis",
        detail: "Sales, profit margin, product & regional trend evaluation",
        iconName: "searchCheck",
      },
      {
        name: "Data Visualization",
        detail: "Selecting the right chart and visual hierarchy for clarity",
        iconName: "pieChart",
      },
      {
        name: "Business Reporting",
        detail: "Translating metrics into concise, actionable written summaries",
        iconName: "clipboardList",
      },
    ],
  },
  {
    id: "computer-teaching",
    title: "COMPUTER & TEACHING",
    subtitle: "Practical training & foundational tech skills",
    accent: "purple",
    items: [
      {
        name: "Computer Fundamentals",
        detail: "Hardware, operating systems, file management & productivity",
        iconName: "monitor",
      },
      {
        name: "MS Office",
        detail: "Word, Excel, PowerPoint & everyday office workflows",
        iconName: "briefcase",
      },
      {
        name: "Internet Applications",
        detail: "Web tools, cloud collaboration, email & digital safety",
        iconName: "globe",
      },
      {
        name: "Basic AI",
        detail: "Introductory AI concepts, practical prompting & awareness",
        iconName: "cpu",
      },
      {
        name: "Computer Training",
        detail: "4+ years guiding students in hands-on lab sessions",
        iconName: "graduationCap",
      },
    ],
  },
];

export const experienceData = [
  {
    id: "iant-palanpur",
    organization: "Institute of Advanced Network Technology (IANT), Palanpur",
    position: "Computer Faculty",
    period: "April 2022 – Present",
    location: "Palanpur, Gujarat, India",
    badge: "Current Role • 4+ Years",
    summary:
      "Delivering practical, hands-on computer education while mentoring learners in office productivity, spreadsheet workflows, and foundational technology skills.",
    responsibilities: [
      "Teaching Computer Fundamentals",
      "Teaching MS Office applications",
      "Teaching Microsoft Excel",
      "Teaching Internet Basics",
      "Introducing students to Basic AI",
      "Supporting practical computer learning",
    ],
  },
];

export const teachingsData: TeachingCardItem[] = [
  {
    id: "computer-fundamentals",
    title: "Computer Fundamentals",
    description:
      "Building strong digital confidence from system architecture and operating systems to structured file management.",
    topics: ["Hardware & OS Basics", "File Organization", "Keyboard & Productivity", "Practical Lab Workflows"],
    iconName: "monitor",
  },
  {
    id: "ms-office",
    title: "MS Office",
    description:
      "Practical mastery of everyday business tools including structured Word documents, PowerPoint decks, and Excel sheets.",
    topics: ["Microsoft Excel", "Microsoft Word", "Microsoft PowerPoint", "Office Documentation"],
    iconName: "fileSpreadsheet",
  },
  {
    id: "internet-basics",
    title: "Internet Basics",
    description:
      "Essential web literacy covering cloud tools, professional email communication, online research, and safe browsing.",
    topics: ["Web Applications", "Email Etiquette", "Cloud Sharing", "Digital Safety"],
    iconName: "globe",
  },
  {
    id: "basic-ai",
    title: "Basic Artificial Intelligence",
    description:
      "Introducing learners to foundational AI concepts, modern productivity assistants, and responsible usage.",
    topics: ["AI Concepts", "Practical Use Cases", "Prompt Clarity", "Everyday Productivity"],
    iconName: "cpu",
  },
];

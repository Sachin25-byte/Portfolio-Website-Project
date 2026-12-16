import ExcelJS from "exceljs";
import fs from "fs";
import path from "path";

const OUTPUT_DIR = path.join(process.cwd(), "public", "projects");

function styleHeaderRow(row: ExcelJS.Row, bgHex = "FF101A32") {
  row.height = 26;
  row.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: "FFF8FAFC" }, size: 11, name: "Calibri" };
    cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: bgHex } };
    cell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
    cell.border = {
      top: { style: "thin", color: { argb: "FF263653" } },
      bottom: { style: "medium", color: { argb: "FF38BDF8" } },
      left: { style: "thin", color: { argb: "FF263653" } },
      right: { style: "thin", color: { argb: "FF263653" } },
    };
  });
}

function addBanner(ws: ExcelJS.Worksheet, title: string, subtitle: string, colCount: number) {
  ws.mergeCells(1, 1, 1, colCount);
  const titleCell = ws.getCell(1, 1);
  titleCell.value = title;
  titleCell.font = { bold: true, size: 14, color: { argb: "FFF8FAFC" }, name: "Calibri" };
  titleCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF070B18" } };
  titleCell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
  ws.getRow(1).height = 30;

  ws.mergeCells(2, 1, 2, colCount);
  const subCell = ws.getCell(2, 1);
  subCell.value = subtitle;
  subCell.font = { italic: true, size: 10, color: { argb: "FF38BDF8" }, name: "Calibri" };
  subCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF0D1428" } };
  subCell.alignment = { vertical: "middle", horizontal: "left", indent: 1 };
  ws.getRow(2).height = 22;
}

async function generateDataCleaningWorkbook() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "Gautam Parmar";
  wb.created = new Date(2026, 0, 15);

  // Sheet 1: Raw Messy Data
  const raw = wb.addWorksheet("Raw_Messy_Data");
  addBanner(
    raw,
    "SAMPLE PROJECT 01 — RAW MESSY DATASET (BEFORE CLEANING)",
    "Illustrative sample data containing duplicates, whitespace, mixed casing, inconsistent dates & missing fields.",
    8
  );
  raw.addRow([]);
  const rawHeader = raw.addRow([
    "Order ID",
    "Customer Name",
    "City",
    "Region",
    "Category",
    "Order Date",
    "Amount",
    "Email",
  ]);
  styleHeaderRow(rawHeader, "FF334155");

  const messyRows = [
    ["ORD-1001", "  ramesh patel ", "palanpur", "", "electronics", "2026/01/05", "Rs. 14500", "ramesh.p@sample.test"],
    ["ORD-1002", "MEERA SHAH", "AHMEDABAD ", "West", "Office Supplies", "07-01-2026", "4200", "meera.shah@sample.test"],
    ["ORD-1002", "MEERA SHAH", "AHMEDABAD", "West", "Office Supplies", "07-01-2026", "4200", "meera.shah@sample.test"],
    ["ORD-1003", "vikram  joshi", "Surat", "west", "FURNITURE", "Jan 11, 2026", "₹18,900", ""],
    ["ORD-1004", "Ananya Desai", "vadodara", "", "Electronics", "2026.01.14", "22400", "ananya.d@sample.test"],
    ["ORD-1005", "  kiran modi", "Rajkot", "West", "accessories", "18/01/2026", "3150 ", "kiran.modi@sample.test"],
    ["ORD-1005", "kiran modi", "Rajkot", "West", "accessories", "18/01/2026", "3150", "kiran.modi@sample.test"],
    ["ORD-1006", "priya Nair", "PUNE", "West", "Software", "2026-01-22", "9600", "priya.nair@sample.test"],
    ["ORD-1007", "deepak  verma", "jaipur", "", "Electronics", "25-01-2026", "15800", "deepak.v@sample.test"],
    ["ORD-1007", "deepak  verma", "jaipur", "", "Electronics", "25-01-2026", "15800", "deepak.v@sample.test"],
    ["ORD-1008", "SNEHA KULKARNI ", "mumbai", "west", "furniture", "2026/01/28", "Rs. 24000", ""],
    ["ORD-1009", "arjun mehta", "Udaipur", "North", "Office Supplies", "29-01-2026", "5400", "arjun.m@sample.test"],
    ["ORD-1009", "arjun mehta", "Udaipur", "North", "Office Supplies", "29-01-2026", "5400", "arjun.m@sample.test"],
    ["ORD-1010", "neha  trivedi", "PALANPUR", "", "Software", "2026-01-31", "7200", "neha.t@sample.test"],
  ];

  messyRows.forEach((r, idx) => {
    const row = raw.addRow(r);
    row.height = 20;
    if (idx === 2 || idx === 6 || idx === 9 || idx === 12) {
      row.eachCell((c) => {
        c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFEE2E2" } };
        c.font = { color: { argb: "FF991B1B" }, size: 10, name: "Calibri" };
      });
    }
  });
  raw.columns = [
    { width: 13 },
    { width: 22 },
    { width: 16 },
    { width: 12 },
    { width: 18 },
    { width: 16 },
    { width: 14 },
    { width: 26 },
  ];

  // Sheet 2: Cleaned Master Data
  const clean = wb.addWorksheet("Cleaned_Master_Data");
  addBanner(
    clean,
    "SAMPLE PROJECT 01 — CLEANED MASTER DATASET (AFTER CLEANING)",
    "Deduplicated, trimmed, standardized casing, consistent YYYY-MM-DD dates, numeric INR currency & missing-value resolution.",
    8
  );
  clean.addRow([]);
  const cleanHeader = clean.addRow([
    "Order ID",
    "Customer Name",
    "City",
    "Region",
    "Category",
    "Order Date",
    "Amount (INR)",
    "Email Status",
  ]);
  styleHeaderRow(cleanHeader, "FF1D4ED8");

  const cleanedRows = [
    ["ORD-1001", "Ramesh Patel", "Palanpur", "West", "Electronics", new Date(2026, 0, 5), 14500, "ramesh.p@sample.test"],
    ["ORD-1002", "Meera Shah", "Ahmedabad", "West", "Office Supplies", new Date(2026, 0, 7), 4200, "meera.shah@sample.test"],
    ["ORD-1003", "Vikram Joshi", "Surat", "West", "Furniture", new Date(2026, 0, 11), 18900, "Pending Update"],
    ["ORD-1004", "Ananya Desai", "Vadodara", "West", "Electronics", new Date(2026, 0, 14), 22400, "ananya.d@sample.test"],
    ["ORD-1005", "Kiran Modi", "Rajkot", "West", "Accessories", new Date(2026, 0, 18), 3150, "kiran.modi@sample.test"],
    ["ORD-1006", "Priya Nair", "Pune", "West", "Software", new Date(2026, 0, 22), 9600, "priya.nair@sample.test"],
    ["ORD-1007", "Deepak Verma", "Jaipur", "North", "Electronics", new Date(2026, 0, 25), 15800, "deepak.v@sample.test"],
    ["ORD-1008", "Sneha Kulkarni", "Mumbai", "West", "Furniture", new Date(2026, 0, 28), 24000, "Pending Update"],
    ["ORD-1009", "Arjun Mehta", "Udaipur", "North", "Office Supplies", new Date(2026, 0, 29), 5400, "arjun.m@sample.test"],
    ["ORD-1010", "Neha Trivedi", "Palanpur", "West", "Software", new Date(2026, 0, 31), 7200, "neha.t@sample.test"],
  ];

  cleanedRows.forEach((r, idx) => {
    const row = clean.addRow(r);
    row.height = 21;
    row.getCell(6).numFmt = "yyyy-mm-dd";
    row.getCell(7).numFmt = "₹#,##0";
    row.getCell(7).alignment = { horizontal: "right", vertical: "middle" };
    if (idx % 2 === 1) {
      row.eachCell((c) => {
        c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF1F5F9" } };
      });
    }
  });

  const totalRow = clean.addRow(["TOTAL", { formula: 'COUNTA(A5:A14)&" Orders"' }, "", "", "", "", { formula: "SUM(G5:G14)" }, ""]);
  totalRow.height = 24;
  totalRow.font = { bold: true, size: 11 };
  totalRow.getCell(7).numFmt = "₹#,##0";
  totalRow.eachCell((c) => {
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFDBEAFE" } };
    c.border = { top: { style: "medium", color: { argb: "FF2563EB" } } };
  });

  clean.autoFilter = "A4:H14";
  clean.views = [{ state: "frozen", ySplit: 4 }];
  clean.columns = [
    { width: 13 },
    { width: 20 },
    { width: 15 },
    { width: 12 },
    { width: 18 },
    { width: 15 },
    { width: 16 },
    { width: 25 },
  ];

  // Sheet 3: Audit Summary
  const audit = wb.addWorksheet("Cleaning_Audit_Summary");
  addBanner(
    audit,
    "DATA CLEANING AUDIT SUMMARY (ILLUSTRATIVE SAMPLE)",
    "Prepared by Gautam Parmar — Excel Data Cleaning Demonstration",
    3
  );
  audit.addRow([]);
  const ah = audit.addRow(["Metric", "Value", "Cleaning Technique Used"]);
  styleHeaderRow(ah, "FF0F172A");
  audit.addRow(["Raw Rows Imported", { formula: "COUNTA(Raw_Messy_Data!A5:A18)" }, "Source export inspection"]);
  audit.addRow(["Clean Unique Rows", { formula: "COUNTA(Cleaned_Master_Data!A5:A14)" }, "Remove Duplicates on Order ID"]);
  audit.addRow(["Duplicate Rows Removed", { formula: "B5-B6" }, "COUNTIF & Deduplication"]);
  audit.addRow(["Total Verified Order Value", { formula: "SUM(Cleaned_Master_Data!G5:G14)" }, "Numeric conversion + SUM()"]);
  audit.getCell("B8").numFmt = "₹#,##0";
  audit.columns = [{ width: 28 }, { width: 18 }, { width: 40 }];

  await wb.xlsx.writeFile(path.join(OUTPUT_DIR, "Data Cleaning Sample.xlsx"));
}

async function generateDataFormattingWorkbook() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "Gautam Parmar";

  const raw = wb.addWorksheet("Raw_Unformatted");
  addBanner(raw, "SAMPLE PROJECT 02 — RAW UNFORMATTED SPREADSHEET", "Unstyled flat export before structured table formatting.", 9);
  raw.addRow([]);
  raw.addRow(["inv_id", "dt", "seg", "prod", "cat", "qty", "price", "rev", "stat"]);
  const rows = [
    ["INV-2401", "2026-02-02", "Retail", "LaserJet Pro Printer", "Electronics", 4, 18500, 74000, "Paid"],
    ["INV-2402", "2026-02-05", "Corporate", "Ergonomic Mesh Chair", "Furniture", 12, 8200, 98400, "Paid"],
    ["INV-2403", "2026-02-09", "Education", "MS Office Suite License", "Software", 25, 3600, 90000, "Paid"],
    ["INV-2404", "2026-02-12", "SMB", "27-Inch IPS Monitor", "Electronics", 6, 16500, 99000, "Processing"],
    ["INV-2405", "2026-02-16", "Corporate", "Standing Desk Frame", "Furniture", 5, 19200, 96000, "Paid"],
    ["INV-2406", "2026-02-20", "Retail", "Wireless Keyboard Combo", "Accessories", 30, 1950, 58500, "Pending"],
    ["INV-2407", "2026-02-24", "Education", "USB-C Multiport Hub", "Accessories", 22, 2400, 52800, "Paid"],
  ];
  rows.forEach((r) => raw.addRow(r));

  const fmt = wb.addWorksheet("Formatted_Table");
  addBanner(
    fmt,
    "SAMPLE PROJECT 02 — PROFESSIONALLY FORMATTED EXCEL TABLE",
    "Illustrative sample report with clear headers, currency & percentage formats, freeze panes, active filters, and SUBTOTAL summary.",
    10
  );
  fmt.addRow([]);
  const fh = fmt.addRow([
    "Invoice ID",
    "Invoice Date",
    "Client Segment",
    "Product Name",
    "Category",
    "Units",
    "Unit Price",
    "Total Revenue",
    "Margin %",
    "Payment Status",
  ]);
  styleHeaderRow(fh, "FF1E3A8A");

  const formattedData = [
    ["INV-2401", new Date(2026, 1, 2), "Retail", "LaserJet Pro Printer", "Electronics", 4, 18500, 0.245, "Paid"],
    ["INV-2402", new Date(2026, 1, 5), "Corporate", "Ergonomic Mesh Chair", "Furniture", 12, 8200, 0.28, "Paid"],
    ["INV-2403", new Date(2026, 1, 9), "Education", "MS Office Suite License", "Software", 25, 3600, 0.35, "Paid"],
    ["INV-2404", new Date(2026, 1, 12), "SMB", "27-Inch IPS Monitor", "Electronics", 6, 16500, 0.21, "Processing"],
    ["INV-2405", new Date(2026, 1, 16), "Corporate", "Standing Desk Frame", "Furniture", 5, 19200, 0.265, "Paid"],
    ["INV-2406", new Date(2026, 1, 20), "Retail", "Wireless Keyboard Combo", "Accessories", 30, 1950, 0.31, "Pending"],
    ["INV-2407", new Date(2026, 1, 24), "Education", "USB-C Multiport Hub", "Accessories", 22, 2400, 0.295, "Paid"],
  ];

  formattedData.forEach((d, idx) => {
    const rowNum = 5 + idx;
    const row = fmt.addRow([
      d[0],
      d[1],
      d[2],
      d[3],
      d[4],
      d[5],
      d[6],
      { formula: `F${rowNum}*G${rowNum}` },
      d[7],
      d[8],
    ]);
    row.height = 22;
    row.getCell(2).numFmt = "dd mmm yyyy";
    row.getCell(6).alignment = { horizontal: "right", vertical: "middle" };
    row.getCell(7).numFmt = "₹#,##0";
    row.getCell(8).numFmt = "₹#,##0";
    row.getCell(9).numFmt = "0.0%";
    const statusCell = row.getCell(10);
    statusCell.alignment = { horizontal: "center", vertical: "middle" };
    if (d[8] === "Paid") {
      statusCell.font = { bold: true, color: { argb: "FF065F46" } };
      statusCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFD1FAE5" } };
    } else if (d[8] === "Processing") {
      statusCell.font = { bold: true, color: { argb: "FF1E40AF" } };
      statusCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFDBEAFE" } };
    } else {
      statusCell.font = { bold: true, color: { argb: "FF92400E" } };
      statusCell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFEF3C7" } };
    }

    if (idx % 2 === 1) {
      for (let col = 1; col <= 9; col++) {
        row.getCell(col).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF8FAFC" } };
      }
    }
  });

  const subRow = fmt.addRow([
    "TOTAL (Filtered)",
    "",
    "",
    "",
    "",
    { formula: "SUBTOTAL(9,F5:F11)" },
    "",
    { formula: "SUBTOTAL(9,H5:H11)" },
    { formula: "SUBTOTAL(1,I5:I11)" },
    "",
  ]);
  subRow.height = 25;
  subRow.font = { bold: true, size: 11 };
  subRow.getCell(8).numFmt = "₹#,##0";
  subRow.getCell(9).numFmt = "0.0%";
  subRow.eachCell((c) => {
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFE0F2FE" } };
    c.border = { top: { style: "medium", color: { argb: "FF0284C7" } } };
  });

  fmt.autoFilter = "A4:J11";
  fmt.views = [{ state: "frozen", ySplit: 4 }];
  fmt.columns = [
    { width: 13 },
    { width: 15 },
    { width: 15 },
    { width: 25 },
    { width: 15 },
    { width: 10 },
    { width: 14 },
    { width: 16 },
    { width: 12 },
    { width: 16 },
  ];

  await wb.xlsx.writeFile(path.join(OUTPUT_DIR, "Data Formatting Sample.xlsx"));
}

async function generateSalesDashboardWorkbook() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "Gautam Parmar";

  const dash = wb.addWorksheet("Dashboard_KPI_Summary");
  addBanner(
    dash,
    "SAMPLE PROJECT 03 — SALES PERFORMANCE DASHBOARD (DEMONSTRATION DATA)",
    "Illustrative 12-month sales, profit, margin, regional, and category KPI summary prepared in Excel.",
    5
  );
  dash.addRow([]);
  const kh = dash.addRow(["Executive KPI", "Sample Value", "Calculation Source", "Notes", "Status"]);
  styleHeaderRow(kh, "FF1E3A8A");
  dash.addRow(["Total Sales", { formula: "SUM(Monthly_Trend!B5:B16)" }, "Monthly_Trend!B5:B16", "12-Month Illustrative Total", "Verified"]);
  dash.addRow(["Total Profit", { formula: "SUM(Monthly_Trend!C5:C16)" }, "Monthly_Trend!C5:C16", "Net Sample Profit", "Verified"]);
  dash.addRow(["Total Orders", { formula: "SUM(Monthly_Trend!D5:D16)" }, "Monthly_Trend!D5:D16", "Completed Sample Orders", "Verified"]);
  dash.addRow(["Profit Margin %", { formula: "B6/B5" }, "Total Profit / Total Sales", "Blended Sample Margin", "Verified"]);
  dash.getCell("B5").numFmt = "₹#,##0";
  dash.getCell("B6").numFmt = "₹#,##0";
  dash.getCell("B7").numFmt = "#,##0";
  dash.getCell("B8").numFmt = "0.0%";
  dash.columns = [{ width: 20 }, { width: 18 }, { width: 24 }, { width: 28 }, { width: 14 }];

  const monthly = wb.addWorksheet("Monthly_Trend");
  addBanner(monthly, "MONTHLY SALES & PROFIT TREND (ILLUSTRATIVE SAMPLE DATA)", "Jan–Dec monthly breakdown linked to Dashboard KPIs.", 5);
  monthly.addRow([]);
  const mh = monthly.addRow(["Month", "Sales (INR)", "Profit (INR)", "Orders", "Profit Margin %"]);
  styleHeaderRow(mh, "FF1D4ED8");

  const mData = [
    ["Jan", 320000, 68800, 84],
    ["Feb", 345000, 75900, 91],
    ["Mar", 380000, 87400, 98],
    ["Apr", 360000, 79200, 92],
    ["May", 395000, 90850, 101],
    ["Jun", 410000, 94300, 105],
    ["Jul", 385000, 86625, 96],
    ["Aug", 405000, 93150, 104],
    ["Sep", 430000, 101050, 110],
    ["Oct", 465000, 111600, 118],
    ["Nov", 495000, 118800, 124],
    ["Dec", 470000, 110125, 117],
  ];
  mData.forEach((m, i) => {
    const rNum = 5 + i;
    const row = monthly.addRow([m[0], m[1], m[2], m[3], { formula: `C${rNum}/B${rNum}` }]);
    row.getCell(2).numFmt = "₹#,##0";
    row.getCell(3).numFmt = "₹#,##0";
    row.getCell(4).numFmt = "#,##0";
    row.getCell(5).numFmt = "0.0%";
  });
  const mTot = monthly.addRow([
    "TOTAL",
    { formula: "SUM(B5:B16)" },
    { formula: "SUM(C5:C16)" },
    { formula: "SUM(D5:D16)" },
    { formula: "C17/B17" },
  ]);
  mTot.font = { bold: true };
  mTot.getCell(2).numFmt = "₹#,##0";
  mTot.getCell(3).numFmt = "₹#,##0";
  mTot.getCell(5).numFmt = "0.0%";
  monthly.columns = [{ width: 12 }, { width: 16 }, { width: 16 }, { width: 12 }, { width: 18 }];

  const regCat = wb.addWorksheet("Region_And_Category");
  addBanner(regCat, "SALES BY REGION & CATEGORY (ILLUSTRATIVE SAMPLE DATA)", "Supporting tables for Pivot Charts.", 4);
  regCat.addRow([]);
  const rh = regCat.addRow(["Region", "Sales (INR)", "Profit (INR)", "Revenue Share"]);
  styleHeaderRow(rh, "FF0F172A");
  const rData = [
    ["West", 1652400, 413100, 0.34],
    ["South", 1312200, 301806, 0.27],
    ["North", 1117800, 234738, 0.23],
    ["East", 777600, 168156, 0.16],
  ];
  rData.forEach((r) => {
    const row = regCat.addRow(r);
    row.getCell(2).numFmt = "₹#,##0";
    row.getCell(3).numFmt = "₹#,##0";
    row.getCell(4).numFmt = "0.0%";
  });
  regCat.addRow([]);
  const ch = regCat.addRow(["Category", "Sales (INR)", "Profit (INR)", "Revenue Share"]);
  styleHeaderRow(ch, "FF0F172A");
  const cData = [
    ["Electronics", 1846800, 387828, 0.38],
    ["Furniture", 1360800, 326592, 0.28],
    ["Software", 923400, 277020, 0.19],
    ["Accessories", 729000, 126360, 0.15],
  ];
  cData.forEach((c) => {
    const row = regCat.addRow(c);
    row.getCell(2).numFmt = "₹#,##0";
    row.getCell(3).numFmt = "₹#,##0";
    row.getCell(4).numFmt = "0.0%";
  });
  regCat.columns = [{ width: 18 }, { width: 18 }, { width: 18 }, { width: 16 }];

  await wb.xlsx.writeFile(path.join(OUTPUT_DIR, "Sales Dashboard Sample.xlsx"));
}

async function generateBusinessAnalysisWorkbook() {
  const wb = new ExcelJS.Workbook();
  wb.creator = "Gautam Parmar";

  const summary = wb.addWorksheet("Executive_Summary");
  addBanner(
    summary,
    "SAMPLE PROJECT 04 — BUSINESS DATA ANALYSIS & INSIGHTS REPORT",
    "Illustrative sample executive summary translating quarterly trends, product margins & regional metrics into recommendations.",
    3
  );
  summary.addRow([]);
  const sh = summary.addRow(["Insight Area", "Key Finding (Illustrative Sample)", "Recommended Action"]);
  styleHeaderRow(sh, "FF1E3A8A");
  summary.addRow([
    "Product Profitability",
    "Office Software delivers 34.0% net margin vs 18.0% on standalone Accessories.",
    "Bundle Software packs with hardware sales in Q1–Q2.",
  ]);
  summary.addRow([
    "Quarterly Growth",
    "Q4 Revenue (₹14,30,000) rose 36.8% over Q1 while margin expanded from 22.2% to 23.8%.",
    "Replicate Q4 bundle mix during slower Q1/Q2 months.",
  ]);
  summary.addRow([
    "Regional Opportunity",
    "East has the highest Avg Order Value (₹4,050) despite lowest order volume (192).",
    "Increase corporate outreach in East territory & audit North discounting.",
  ]);
  summary.columns = [{ width: 24 }, { width: 52 }, { width: 48 }];
  summary.getRow(5).height = 34;
  summary.getRow(6).height = 34;
  summary.getRow(7).height = 34;

  const qtr = wb.addWorksheet("Quarterly_Performance");
  addBanner(qtr, "QUARTERLY SALES & PROFIT TREND (ILLUSTRATIVE SAMPLE DATA)", "Q1–Q4 performance summary.", 5);
  qtr.addRow([]);
  const qh = qtr.addRow(["Quarter", "Sales (INR)", "Profit (INR)", "Orders", "Profit Margin %"]);
  styleHeaderRow(qh, "FF1D4ED8");
  const qData = [
    ["Q1 (Jan-Mar)", 1045000, 232100, 273],
    ["Q2 (Apr-Jun)", 1165000, 264350, 298],
    ["Q3 (Jul-Sep)", 1220000, 280825, 310],
    ["Q4 (Oct-Dec)", 1430000, 340525, 359],
  ];
  qData.forEach((q, idx) => {
    const rNum = 5 + idx;
    const row = qtr.addRow([q[0], q[1], q[2], q[3], { formula: `C${rNum}/B${rNum}` }]);
    row.getCell(2).numFmt = "₹#,##0";
    row.getCell(3).numFmt = "₹#,##0";
    row.getCell(5).numFmt = "0.0%";
  });
  const qTot = qtr.addRow([
    "FULL YEAR",
    { formula: "SUM(B5:B8)" },
    { formula: "SUM(C5:C8)" },
    { formula: "SUM(D5:D8)" },
    { formula: "C9/B9" },
  ]);
  qTot.font = { bold: true };
  qTot.getCell(2).numFmt = "₹#,##0";
  qTot.getCell(3).numFmt = "₹#,##0";
  qTot.getCell(5).numFmt = "0.0%";
  qtr.columns = [{ width: 18 }, { width: 16 }, { width: 16 }, { width: 12 }, { width: 18 }];

  const regProd = wb.addWorksheet("Product_&_Regional_Analysis");
  addBanner(regProd, "PRODUCT LINE & REGIONAL BREAKDOWN (ILLUSTRATIVE SAMPLE DATA)", "Margin & Average Order Value formulas.", 5);
  regProd.addRow([]);
  const ph = regProd.addRow(["Product Line", "Revenue (INR)", "Profit (INR)", "YoY Growth", "Profit Margin %"]);
  styleHeaderRow(ph, "FF0F172A");
  const pRows = [
    ["Office Software Pack", 486000, 165240, "+18%"],
    ["Ergonomic Chairs", 557600, 144976, "+14%"],
    ["Standing Desks", 403200, 100800, "+12%"],
    ["27-Inch Monitors", 693000, 152460, "+16%"],
    ["LaserJet Printers", 444000, 93240, "+7%"],
    ["Peripherals & Hubs", 392000, 70560, "+9%"],
  ];
  pRows.forEach((p, idx) => {
    const rNum = 5 + idx;
    const row = regProd.addRow([p[0], p[1], p[2], p[3], { formula: `C${rNum}/B${rNum}` }]);
    row.getCell(2).numFmt = "₹#,##0";
    row.getCell(3).numFmt = "₹#,##0";
    row.getCell(5).numFmt = "0.0%";
  });

  regProd.addRow([]);
  const rgh = regProd.addRow(["Region", "Revenue (INR)", "Profit (INR)", "Orders", "Avg Order Value"]);
  styleHeaderRow(rgh, "FF0F172A");
  const rgRows = [
    ["West", 1652400, 413100, 418],
    ["South", 1312200, 301806, 342],
    ["North", 1117800, 234738, 288],
    ["East", 777600, 168156, 192],
  ];
  rgRows.forEach((rg, idx) => {
    const rNum = 13 + idx;
    const row = regProd.addRow([rg[0], rg[1], rg[2], rg[3], { formula: `B${rNum}/D${rNum}` }]);
    row.getCell(2).numFmt = "₹#,##0";
    row.getCell(3).numFmt = "₹#,##0";
    row.getCell(5).numFmt = "₹#,##0";
  });
  regProd.columns = [{ width: 24 }, { width: 18 }, { width: 18 }, { width: 14 }, { width: 18 }];

  await wb.xlsx.writeFile(path.join(OUTPUT_DIR, "Business Analysis Sample.xlsx"));
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  await generateDataCleaningWorkbook();
  await generateDataFormattingWorkbook();
  await generateSalesDashboardWorkbook();
  await generateBusinessAnalysisWorkbook();
  console.log("Generated all 4 sample Excel files in", OUTPUT_DIR);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

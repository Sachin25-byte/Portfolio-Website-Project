"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpDown, Filter, Table2 } from "lucide-react";
import { formattingSampleRows } from "@/data/projectsData";

export function DataFormattingInteractive() {
  const [viewMode, setViewMode] = useState<"formatted" | "raw">("formatted");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [sortByRevenueDesc, setSortByRevenueDesc] = useState<boolean>(false);

  const categories = ["All", "Electronics", "Furniture", "Software", "Accessories"];

  const visibleRows = useMemo(() => {
    const filtered =
      categoryFilter === "All"
        ? [...formattingSampleRows]
        : formattingSampleRows.filter((r) => r.category === categoryFilter);

    if (sortByRevenueDesc) {
      filtered.sort((a, b) => b.revenue - a.revenue);
    }
    return filtered;
  }, [categoryFilter, sortByRevenueDesc]);

  const totalUnits = visibleRows.reduce((sum, r) => sum + r.units, 0);
  const totalRevenue = visibleRows.reduce((sum, r) => sum + r.revenue, 0);

  return (
    <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-main)]">
            Raw vs. Formatted Excel Table Preview
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Test live category filtering, revenue sorting, and compare plain vs. formatted layout.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1">
            <button
              type="button"
              onClick={() => setViewMode("raw")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === "raw"
                  ? "bg-slate-700 text-white"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              Raw Unstyled
            </button>
            <button
              type="button"
              onClick={() => setViewMode("formatted")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === "formatted"
                  ? "bg-[#0D9488] text-white"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              <span>Formatted Table</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter & Sort Controls */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <Filter className="h-3.5 w-3.5 text-[#0D9488]" />
            <span>Filter Category:</span>
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                categoryFilter === cat
                  ? "bg-[#1E3A8A] text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setSortByRevenueDesc((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
            sortByRevenueDesc
              ? "border-[#0D9488] bg-[#0D9488]/12 text-[#0D9488]"
              : "border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
          }`}
        >
          <ArrowUpDown className="h-3.5 w-3.5" />
          <span>{sortByRevenueDesc ? "Sorted: Revenue High → Low" : "Sort by Revenue"}</span>
        </button>
      </div>

      {/* Spreadsheet Preview */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-[var(--border-subtle)]">
        {viewMode === "raw" ? (
          <table className="w-full min-w-[760px] border-collapse text-left font-mono text-xs text-[var(--text-secondary)]">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <th className="p-2.5">inv_id</th>
                <th className="p-2.5">dt</th>
                <th className="p-2.5">seg</th>
                <th className="p-2.5">prod</th>
                <th className="p-2.5">cat</th>
                <th className="p-2.5">qty</th>
                <th className="p-2.5">price</th>
                <th className="p-2.5">rev</th>
                <th className="p-2.5">stat</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => (
                <tr key={row.invoiceId} className="border-b border-[var(--border-subtle)]">
                  <td className="p-2.5">{row.invoiceId}</td>
                  <td className="p-2.5">{row.dateISO}</td>
                  <td className="p-2.5">{row.clientSegment}</td>
                  <td className="p-2.5">{row.product}</td>
                  <td className="p-2.5">{row.category}</td>
                  <td className="p-2.5">{row.units}</td>
                  <td className="p-2.5">{row.unitPrice}</td>
                  <td className="p-2.5">{row.revenue}</td>
                  <td className="p-2.5">{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full min-w-[820px] border-collapse text-left text-xs">
            <thead>
              <tr className="bg-[#1E3A8A] text-[11px] font-bold uppercase tracking-wider text-white">
                <th className="px-4 py-3.5">Invoice ID</th>
                <th className="px-4 py-3.5">Invoice Date</th>
                <th className="px-4 py-3.5">Segment</th>
                <th className="px-4 py-3.5">Product Name</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5 text-right">Units</th>
                <th className="px-4 py-3.5 text-right">Unit Price</th>
                <th className="px-4 py-3.5 text-right">Total Revenue</th>
                <th className="px-4 py-3.5 text-right">Margin %</th>
                <th className="px-4 py-3.5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {visibleRows.map((row, i) => (
                <tr
                  key={row.invoiceId}
                  className={
                    i % 2 === 0
                      ? "bg-[var(--bg-card)]"
                      : "bg-[var(--bg-primary)]"
                  }
                >
                  <td className="px-4 py-3 font-mono font-semibold text-[var(--brand-navy)]">
                    {row.invoiceId}
                  </td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">
                    {row.dateFormatted}
                  </td>
                  <td className="px-4 py-3 text-[var(--text-main)]">
                    {row.clientSegment}
                  </td>
                  <td className="px-4 py-3 font-medium text-[var(--text-main)]">
                    {row.product}
                  </td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">
                    {row.category}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-[var(--text-main)]">
                    {row.units}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-[var(--text-secondary)]">
                    ₹{row.unitPrice.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-[var(--text-main)]">
                    ₹{row.revenue.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-[#0D9488]">
                    {row.marginPct.toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        row.status === "Paid"
                          ? "bg-teal-100 text-teal-800"
                          : row.status === "Processing"
                            ? "bg-blue-100 text-blue-900"
                            : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[#1E3A8A]/40 bg-blue-50/70 font-bold text-[#1E293B]">
                <td className="px-4 py-3.5 text-[#1E3A8A]" colSpan={5}>
                  SUBTOTAL ({visibleRows.length} Visible Sample Orders)
                </td>
                <td className="px-4 py-3.5 text-right font-mono">{totalUnits}</td>
                <td className="px-4 py-3.5" />
                <td className="px-4 py-3.5 text-right font-mono text-[#0D9488]">
                  ₹{totalRevenue.toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3.5" colSpan={2} />
              </tr>
            </tfoot>
          </table>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, CopyMinus, Sparkles } from "lucide-react";
import { cleaningCleanRows, cleaningRawRows } from "@/data/projectsData";

export function DataCleaningInteractive() {
  const [viewMode, setViewMode] = useState<"before" | "after">("before");

  const rows = viewMode === "before" ? cleaningRawRows : cleaningCleanRows;

  return (
    <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-main)]">
            Before &amp; After Dataset Comparison
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Switch between the messy raw export and the cleaned, Pivot-ready master table.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Dataset View Toggle"
          className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "before"}
            onClick={() => setViewMode("before")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
              viewMode === "before"
                ? "bg-rose-600 text-white shadow-xs"
                : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>Before (Raw Messy)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "after"}
            onClick={() => setViewMode("after")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
              viewMode === "after"
                ? "bg-[#0D9488] text-white shadow-xs"
                : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>After (Cleaned Master)</span>
          </button>
        </div>
      </div>

      {/* Cleaning Summary Pills */}
      <div className="mt-5 flex flex-wrap gap-3 text-xs">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-[var(--text-secondary)]">
          <CopyMinus className="h-3.5 w-3.5 text-rose-600" />
          <span>Duplicate Order IDs flagged &amp; removed</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-[var(--text-secondary)]">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#0D9488]" />
          <span>TRIM + PROPER casing applied</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-[var(--text-secondary)]">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#1E3A8A]" />
          <span>Missing Regions mapped &amp; dates standardized</span>
        </span>
      </div>

      {/* Responsive Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl border border-[var(--border-subtle)]">
        <table className="w-full min-w-[780px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[11px] font-bold uppercase tracking-wider text-[var(--brand-navy)]">
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Region</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Order Date</th>
              <th className="px-4 py-3 text-right">Amount</th>
              <th className="px-4 py-3">
                {viewMode === "before" ? "Detected Issues" : "Email Status"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {rows.map((row, idx) => {
              const isDup = row.status === "duplicate-removed";
              return (
                <tr
                  key={`${row.orderId}-${idx}`}
                  className={
                    isDup
                      ? "bg-rose-50 text-rose-900"
                      : "bg-[var(--bg-card)] hover:bg-[var(--bg-primary)]"
                  }
                >
                  <td className="px-4 py-3 font-mono font-semibold text-[var(--brand-navy)]">
                    {row.orderId}
                  </td>
                  <td className="px-4 py-3 font-mono">
                    {viewMode === "before" ? `"${row.customer}"` : row.customer}
                  </td>
                  <td className="px-4 py-3">{row.city}</td>
                  <td className="px-4 py-3">
                    {row.region ? (
                      row.region
                    ) : (
                      <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                        MISSING
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">{row.category}</td>
                  <td className="px-4 py-3 font-mono">{row.orderDate}</td>
                  <td className="px-4 py-3 text-right font-mono font-semibold">
                    {row.amount}
                  </td>
                  <td className="px-4 py-3">
                    {viewMode === "before" ? (
                      <div className="flex flex-wrap gap-1">
                        {row.issues?.map((issue) => (
                          <span
                            key={issue}
                            className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                              isDup
                                ? "bg-rose-200/80 text-rose-900"
                                : "bg-amber-100 text-amber-900"
                            }`}
                          >
                            {issue}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-[11px] font-semibold ${
                          row.email === "Pending Update"
                            ? "bg-amber-100 text-amber-900"
                            : "bg-teal-100 text-teal-800"
                        }`}
                      >
                        {row.email}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

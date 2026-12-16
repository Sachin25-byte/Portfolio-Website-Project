"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { CheckCircle2, Lightbulb } from "lucide-react";
import { businessAnalysisData } from "@/data/projectsData";
import { useIsClient } from "@/lib/useIsClient";

export function BusinessAnalysisInteractive() {
  const mounted = useIsClient();

  return (
    <div className="space-y-6">
      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Quarterly Sales & Profit Trend */}
        <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6">
          <h2 className="text-lg font-bold text-[var(--text-main)]">
            Quarterly Sales &amp; Profit Trends (Sample)
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Comparing quarter-over-quarter revenue expansion and profit growth
          </p>
          <div className="mt-4 h-72 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={businessAnalysisData.quarterlyPerformance}
                  margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                >
                  <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="quarter"
                    tick={{ fill: "#64748B", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#64748B", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "10px",
                      color: "#1E293B",
                      fontSize: "12px",
                    }}
                    formatter={(val, name) => [
                      `₹${Number(val ?? 0).toLocaleString("en-IN")}`,
                      name === "sales" ? "Sales" : "Profit",
                    ]}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px", color: "#475569" }} />
                  <Bar dataKey="sales" name="Sales" fill="#1E3A8A" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="profit" name="Profit" fill="#0D9488" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : null}
          </div>
        </div>

        {/* Product Margin & Revenue Analysis */}
        <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6">
          <h2 className="text-lg font-bold text-[var(--text-main)]">
            Product Margin Analysis (%)
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Profitability percentage across illustrative product lines
          </p>
          <div className="mt-4 h-72 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={businessAnalysisData.productMatrix}
                  layout="vertical"
                  margin={{ top: 6, right: 16, left: 24, bottom: 0 }}
                >
                  <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fill: "#64748B", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v}%`}
                  />
                  <YAxis
                    type="category"
                    dataKey="product"
                    width={120}
                    tick={{ fill: "#1E293B", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "10px",
                      color: "#1E293B",
                      fontSize: "12px",
                    }}
                    formatter={(val) => [`${Number(val ?? 0).toFixed(1)}%`, "Profit Margin"]}
                  />
                  <Bar dataKey="margin" fill="#0D9488" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : null}
          </div>
        </div>
      </div>

      {/* Regional Analysis Table */}
      <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6">
        <h2 className="text-lg font-bold text-[var(--text-main)]">
          Regional Performance Breakdown
        </h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Revenue, profit, average order value, and margin across regions
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--border-subtle)]">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[11px] font-bold uppercase tracking-wider text-[var(--brand-navy)]">
                <th className="px-4 py-3">Region</th>
                <th className="px-4 py-3 text-right">Sample Revenue</th>
                <th className="px-4 py-3 text-right">Sample Profit</th>
                <th className="px-4 py-3 text-right">Avg Order Value</th>
                <th className="px-4 py-3 text-right">Margin %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {businessAnalysisData.regionalComparison.map((r) => (
                <tr key={r.region} className="hover:bg-[var(--bg-primary)]">
                  <td className="px-4 py-3 font-semibold text-[var(--brand-navy)]">{r.region}</td>
                  <td className="px-4 py-3 text-right font-mono text-[var(--text-main)]">
                    ₹{r.revenue.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-[#0D9488]">
                    ₹{r.profit.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-[var(--text-main)]">
                    ₹{r.avgOrderValue.toLocaleString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-bold text-[var(--brand-navy)]">
                    {r.margin.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Key Business Insights & Summary Report */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {businessAnalysisData.keyInsights.map((insight) => (
            <div
              key={insight.title}
              className="thin-glow-border rounded-2xl bg-[var(--bg-card)] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <Lightbulb className="h-4 w-4 shrink-0 text-[#0D9488]" />
                <span className="rounded-full border border-[#0D9488]/30 bg-[#0D9488]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0D9488]">
                  {insight.metric}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold text-[var(--text-main)]">
                {insight.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {insight.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 lg:col-span-4">
          <h3 className="text-base font-bold text-[var(--text-main)]">
            Executive Summary Report
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Actionable recommendations derived from sample data
          </p>
          <ul className="mt-4 space-y-3">
            {businessAnalysisData.summaryRecommendations.map((rec, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 text-xs leading-relaxed text-[var(--text-main)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

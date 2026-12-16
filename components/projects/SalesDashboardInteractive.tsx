"use client";

import React, { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { IndianRupee, Percent, ShoppingBag, TrendingUp } from "lucide-react";
import { salesDashboardData } from "@/data/projectsData";
import { useIsClient } from "@/lib/useIsClient";

type RegionKey = keyof typeof salesDashboardData.kpis;

export function SalesDashboardInteractive() {
  const [region, setRegion] = useState<RegionKey>("All");
  const mounted = useIsClient();

  const currentKpi = salesDashboardData.kpis[region];
  const regionScale =
    currentKpi.sales / salesDashboardData.kpis.All.sales;

  const filteredMonthly = salesDashboardData.monthlyTrend.map((m) => ({
    month: m.month,
    sales: Math.round(m.sales * regionScale),
    profit: Math.round(m.profit * regionScale),
  }));

  const kpiCards = [
    {
      label: "Total Sales",
      value: `₹${currentKpi.sales.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "text-[#1E3A8A]",
    },
    {
      label: "Total Profit",
      value: `₹${currentKpi.profit.toLocaleString("en-IN")}`,
      icon: TrendingUp,
      color: "text-[#0D9488]",
    },
    {
      label: "Total Orders",
      value: currentKpi.orders.toLocaleString("en-IN"),
      icon: ShoppingBag,
      color: "text-[#1E293B]",
    },
    {
      label: "Profit Margin",
      value: `${currentKpi.margin.toFixed(1)}%`,
      icon: Percent,
      color: "text-[#0D9488]",
    },
  ];

  const regions: RegionKey[] = ["All", "West", "South", "North", "East"];

  return (
    <div className="space-y-6">
      {/* Slicer Bar */}
      <div className="thin-glow-border flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[var(--bg-card)] p-5">
        <div>
          <h2 className="text-lg font-bold text-[var(--text-main)]">
            Interactive Sales Performance Dashboard (Sample Data)
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Filter KPIs and Monthly Trend using the Region Slicer below.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Region Slicer:
          </span>
          {regions.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRegion(r)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                region === r
                  ? "bg-[#0D9488] text-white shadow-sm"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="thin-glow-border rounded-2xl bg-[var(--bg-card)] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  {card.label}
                </span>
                <Icon className={`h-4 w-4 ${card.color}`} />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold text-[var(--text-main)]">
                {card.value}
              </p>
              <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                Region: {region}
              </p>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Monthly Sales Trend */}
        <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[var(--text-main)]">
                Monthly Sales &amp; Profit Trend
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                12-Month trajectory ({region} territory)
              </p>
            </div>
            <span className="rounded-lg border border-[#0D9488]/30 bg-[#0D9488]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0D9488]">
              Sample Trend
            </span>
          </div>
          <div className="h-72 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={filteredMonthly}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="dashNavyGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="dashTealGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0D9488" stopOpacity={0.32} />
                      <stop offset="95%" stopColor="#0D9488" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#64748B", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#64748B", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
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
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="#1E3A8A"
                    strokeWidth={2.5}
                    fill="url(#dashNavyGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="profit"
                    stroke="#0D9488"
                    strokeWidth={2}
                    fill="url(#dashTealGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-[var(--text-secondary)]">
                Loading chart...
              </div>
            )}
          </div>
        </div>

        {/* Sales by Category */}
        <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 lg:col-span-5">
          <h3 className="text-base font-bold text-[var(--text-main)]">
            Sales by Category
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Overall illustrative category revenue mix
          </p>
          <div className="mt-2 h-52 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={salesDashboardData.byCategory}
                    dataKey="sales"
                    nameKey="category"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={4}
                  >
                    {salesDashboardData.byCategory.map((entry) => (
                      <Cell key={entry.category} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "10px",
                      color: "#1E293B",
                      fontSize: "12px",
                    }}
                    formatter={(val) => [
                      `₹${Number(val ?? 0).toLocaleString("en-IN")}`,
                      "Sales",
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : null}
          </div>
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            {salesDashboardData.byCategory.map((c) => (
              <div
                key={c.category}
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs"
              >
                <span className="flex items-center gap-2 text-[var(--text-main)]">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: c.color }}
                  />
                  {c.category}
                </span>
                <span className="font-mono font-semibold text-[var(--brand-navy)]">
                  {c.share}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Grid: Sales by Region + Top Products */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 lg:col-span-5">
          <h3 className="text-base font-bold text-[var(--text-main)]">
            Sales by Region
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Regional revenue &amp; profit comparison
          </p>
          <div className="mt-4 h-64 w-full">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={salesDashboardData.byRegion}
                  margin={{ top: 10, right: 8, left: 0, bottom: 0 }}
                >
                  <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" vertical={false} />
                  <XAxis
                    dataKey="region"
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
                  <Bar dataKey="sales" fill="#1E3A8A" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="profit" fill="#0D9488" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : null}
          </div>
        </div>

        <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 lg:col-span-7">
          <h3 className="text-base font-bold text-[var(--text-main)]">
            Top Sample Products
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Ranked by illustrative total revenue and net margin
          </p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--border-subtle)]">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[11px] font-bold uppercase tracking-wider text-[var(--brand-navy)]">
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3 text-right">Units</th>
                  <th className="px-4 py-3 text-right">Sales</th>
                  <th className="px-4 py-3 text-right">Profit</th>
                  <th className="px-4 py-3 text-right">Margin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {salesDashboardData.topProducts.map((p) => (
                  <tr key={p.name} className="hover:bg-[var(--bg-primary)]">
                    <td className="px-4 py-3 font-medium text-[var(--text-main)]">
                      {p.name}
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                      {p.category}
                    </td>
                    <td className="px-4 py-3 text-right font-mono">{p.units}</td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-[var(--text-main)]">
                      ₹{p.sales.toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-[var(--brand-navy)]">
                      ₹{p.profit.toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-[#0D9488]">
                      {p.margin}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

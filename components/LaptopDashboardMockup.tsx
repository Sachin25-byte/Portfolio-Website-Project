"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { FileSpreadsheet, TrendingUp, ShoppingBag, IndianRupee, Percent } from "lucide-react";
import { salesDashboardData } from "@/data/projectsData";
import { useIsClient } from "@/lib/useIsClient";

export function LaptopDashboardMockup() {
  const mounted = useIsClient();

  const kpis = [
    {
      label: "Total Sales",
      value: "₹48.60L",
      icon: IndianRupee,
      accent: "text-[#1E3A8A]",
      bg: "bg-[#1E3A8A]/10",
    },
    {
      label: "Total Profit",
      value: "₹11.18L",
      icon: TrendingUp,
      accent: "text-[#0D9488]",
      bg: "bg-[#0D9488]/10",
    },
    {
      label: "Total Orders",
      value: "1,240",
      icon: ShoppingBag,
      accent: "text-[#1E293B]",
      bg: "bg-slate-200/70",
    },
    {
      label: "Profit Margin",
      value: "23.0%",
      icon: Percent,
      accent: "text-[#0D9488]",
      bg: "bg-[#0D9488]/10",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="relative w-full"
    >
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 shadow-lg shadow-[#1E3A8A]/8 sm:p-4">
        {/* Header strip */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4 text-[#0D9488]" />
            <div>
              <p className="text-xs font-bold tracking-tight text-[var(--text-main)]">
                Excel Sales Performance Dashboard
              </p>
              <p className="text-[10px] text-[var(--text-secondary)]">
                Pivot Tables • Monthly Trend • Category Breakdown
              </p>
            </div>
          </div>
          <span className="rounded-md border border-[#0D9488]/30 bg-[#0D9488]/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#0D9488]">
            Demonstration Data
          </span>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5 transition-colors hover:border-[#0D9488]/45"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium text-[var(--text-secondary)]">
                    {kpi.label}
                  </span>
                  <span className={`rounded-md p-1 ${kpi.bg} ${kpi.accent}`}>
                    <Icon className="h-3 w-3" />
                  </span>
                </div>
                <p className="mt-1 font-mono text-sm font-bold text-[var(--text-main)]">
                  {kpi.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="mt-3 grid gap-2.5 sm:grid-cols-5">
          {/* Monthly Sales Trend */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5 sm:col-span-3">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[var(--text-main)]">
                Monthly Sales Trend
              </span>
              <span className="font-mono text-[10px] font-semibold text-[#0D9488]">
                Jan–Dec
              </span>
            </div>
            <div className="h-[112px] w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={salesDashboardData.monthlyTrend}
                    margin={{ top: 6, right: 6, left: -24, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="heroTealGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0D9488" stopOpacity={0.32} />
                        <stop offset="95%" stopColor="#0D9488" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "#64748B", fontSize: 9 }}
                      axisLine={false}
                      tickLine={false}
                      interval={1}
                    />
                    <YAxis
                      tick={{ fill: "#64748B", fontSize: 9 }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#FFFFFF",
                        border: "1px solid #E2E8F0",
                        borderRadius: "8px",
                        fontSize: "11px",
                        color: "#1E293B",
                      }}
                      formatter={(val) => [
                        `₹${Number(val ?? 0).toLocaleString("en-IN")}`,
                        "Sales",
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey="sales"
                      stroke="#1E3A8A"
                      strokeWidth={2}
                      fill="url(#heroTealGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-[11px] text-[var(--text-secondary)]">
                  Loading chart...
                </div>
              )}
            </div>
          </div>

          {/* Sales by Category */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5 sm:col-span-2">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[var(--text-main)]">
                Sales by Category
              </span>
              <span className="text-[10px] text-[var(--text-secondary)]">Share</span>
            </div>
            <div className="space-y-2">
              {salesDashboardData.byCategory.map((cat) => (
                <div key={cat.category} className="space-y-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-[var(--text-main)]">{cat.category}</span>
                    <span className="font-mono font-semibold text-[#1E3A8A]">
                      {cat.share}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.share * 2.1}%` }}
                      transition={{ duration: 0.8, delay: 0.25 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

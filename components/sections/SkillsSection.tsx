"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Briefcase,
  ClipboardList,
  Cpu,
  FileCheck,
  FileSpreadsheet,
  FunctionSquare,
  Globe,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Monitor,
  PieChart,
  SearchCheck,
  Sparkles,
  Table2,
  type LucideIcon,
} from "lucide-react";
import { skillCategories } from "@/data/portfolioData";
import { SectionHeader } from "@/components/SectionHeader";

const skillIconMap: Record<string, LucideIcon> = {
  fileSpreadsheet: FileSpreadsheet,
  functionSquare: FunctionSquare,
  table2: Table2,
  barChart3: BarChart3,
  fileCheck: FileCheck,
  layoutDashboard: LayoutDashboard,
  sparkles: Sparkles,
  layers: Layers,
  searchCheck: SearchCheck,
  pieChart: PieChart,
  clipboardList: ClipboardList,
  monitor: Monitor,
  briefcase: Briefcase,
  globe: Globe,
  cpu: Cpu,
  graduationCap: GraduationCap,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="My Toolkit"
          title="My Skills & Capabilities"
          highlight="Skills"
          description="Practical expertise across Microsoft Excel, structured data analysis, and hands-on computer education."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="thin-glow-border flex flex-col rounded-3xl bg-[var(--bg-card)] p-6 sm:p-7"
            >
              <div className="border-b border-[var(--border-subtle)] pb-4">
                <span className="inline-block rounded-full border border-[#1E3A8A]/20 bg-[#1E3A8A]/8 px-3 py-0.5 font-mono text-[11px] font-bold tracking-wider text-[var(--brand-navy)]">
                  {category.title}
                </span>
                <p className="mt-2 text-xs text-[var(--text-secondary)]">
                  {category.subtitle}
                </p>
              </div>

              <div className="mt-5 grid gap-3">
                {category.items.map((item) => {
                  const Icon = skillIconMap[item.iconName] ?? FileSpreadsheet;
                  return (
                    <div
                      key={item.name}
                      className="group flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5 transition-colors hover:border-[#0D9488]/45"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#0D9488]/20 bg-[#0D9488]/10 text-[#0D9488] transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[var(--text-main)]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

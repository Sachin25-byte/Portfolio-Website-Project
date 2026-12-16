"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, FileSpreadsheet, Globe, Monitor } from "lucide-react";
import { teachingsData } from "@/data/portfolioData";
import { SectionHeader } from "@/components/SectionHeader";

const teachingIcons = {
  monitor: Monitor,
  fileSpreadsheet: FileSpreadsheet,
  globe: Globe,
  cpu: Cpu,
};

export function TeachingsSection() {
  return (
    <section
      id="teachings"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Training & Foundations"
          title="What I Teach & Work With"
          highlight="Teach"
          description="Core technology domains I teach daily and apply to practical spreadsheet and office productivity workflows."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teachingsData.map((item, idx) => {
            const Icon = teachingIcons[item.iconName];
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="thin-glow-border flex flex-col justify-between rounded-3xl bg-[var(--bg-card)] p-6 transition-all"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1E3A8A]/15 bg-[#1E3A8A]/8 text-[var(--brand-navy)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[var(--text-main)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {item.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

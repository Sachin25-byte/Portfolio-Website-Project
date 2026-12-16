"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { experienceData } from "@/data/portfolioData";
import { SectionHeader } from "@/components/SectionHeader";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="My Professional Journey"
          highlight="Journey"
          description="Over four years of practical computer instruction, curriculum guidance, and hands-on MS Excel mentoring."
        />

        <div className="mx-auto mt-14 max-w-4xl">
          <div className="relative pl-6 sm:pl-10">
            {/* Vertical Timeline Line */}
            <div
              className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-gradient-to-b from-[#1E3A8A] to-[#0D9488] sm:left-4"
              aria-hidden="true"
            />

            {experienceData.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  className="absolute -left-[22px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#0D9488] bg-[var(--bg-card)] shadow-sm sm:-left-[34px]"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-[#1E3A8A]" />
                </span>

                <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D9488]/30 bg-[#0D9488]/10 px-3 py-1 text-xs font-semibold text-[#0D9488]">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{exp.period}</span>
                      </span>
                      <h3 className="mt-3 text-2xl font-bold text-[var(--text-main)]">
                        {exp.position}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--brand-navy)]">
                          <Building2 className="h-4 w-4" />
                          {exp.organization}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-[#0D9488]" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <span className="rounded-xl border border-[#1E3A8A]/20 bg-[#1E3A8A]/8 px-3 py-1.5 font-mono text-xs font-semibold text-[var(--brand-navy)]">
                      {exp.badge}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {exp.summary}
                  </p>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--brand-navy)]">
                      Key Responsibilities
                    </h4>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 text-sm text-[var(--text-main)]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

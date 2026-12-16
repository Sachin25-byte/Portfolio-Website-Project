"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  Sparkles,
  Table2,
  TrendingUp,
  X,
} from "lucide-react";
import { servicesData, ServiceItem } from "@/data/portfolioData";
import { SectionHeader } from "@/components/SectionHeader";

const serviceIcons = {
  sparkles: Sparkles,
  table: Table2,
  barChart: BarChart3,
  trendingUp: TrendingUp,
};

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  return (
    <section
      id="services"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Services"
          title="What I Do"
          highlight="Do"
          description="Structured Excel workflows designed to clean messy sheets, standardize formatting, visualize KPIs, and uncover clear business insights."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {servicesData.map((service, index) => {
            const Icon = serviceIcons[service.iconName];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="thin-glow-border group flex flex-col justify-between rounded-3xl bg-[var(--bg-card)] p-6 transition-all sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1E3A8A]/15 bg-[#1E3A8A]/8 text-[var(--brand-navy)] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs font-semibold tracking-widest text-[var(--accent-teal)]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-tight text-[var(--text-main)]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm text-[var(--text-main)]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0D9488]/12 text-[#0D9488]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[var(--border-subtle)] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
                  >
                    <span>View Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    href={`/projects/${service.relatedProjectSlug}`}
                    className="text-xs font-semibold text-[var(--brand-navy)] underline-offset-4 hover:text-[#0D9488] hover:underline"
                  >
                    See Sample Project
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold tracking-widest text-[var(--accent-teal)]">
                    {selectedService.number}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="mt-1 text-2xl font-bold text-[var(--text-main)]"
                  >
                    {selectedService.shortTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {selectedService.description}
              </p>

              <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--brand-navy)]">
                  What You Receive
                </p>
                <ul className="mt-3 space-y-2">
                  {selectedService.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-main)]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-main)]">Ideal for: </strong>
                {selectedService.idealFor}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/projects/${selectedService.relatedProjectSlug}`}
                  onClick={() => setSelectedService(null)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm font-semibold text-[var(--brand-navy)] hover:border-[#1E3A8A]"
                >
                  <span>Explore Sample</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/#contact"
                  onClick={() => setSelectedService(null)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0F766E]"
                >
                  <span>Discuss Requirement</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

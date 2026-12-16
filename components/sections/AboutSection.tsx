"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  MapPin,
  Quote,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { aboutInfoCards, aboutParagraphs } from "@/data/portfolioData";
import { SectionHeader } from "@/components/SectionHeader";
import { GpAvatar } from "@/components/GpAvatar";

const iconMap = {
  briefcase: Briefcase,
  building: Building2,
  calendar: Calendar,
  barChart: BarChart3,
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="The Person Behind The Data"
          highlight="Data"
          description="Practical computer training experience combined with structured Excel analytics and clear business reporting."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Identity Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="thin-glow-border flex flex-col items-center rounded-3xl bg-[var(--bg-card)] p-8 text-center">
              <GpAvatar size="lg" />

              <h3 className="mt-6 text-2xl font-bold text-[var(--text-main)]">
                {siteConfig.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[var(--accent-teal)]">
                {siteConfig.roleWithTeaching}
              </p>

              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-1 text-xs text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--brand-navy)]" />
                <span>{siteConfig.shortLocation}</span>
              </div>

              <div className="mt-6 w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-left">
                <div className="flex items-start gap-2.5">
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-teal)]" />
                  <p className="text-xs italic leading-relaxed text-[var(--text-secondary)]">
                    “{siteConfig.objective}”
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Bio & Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm sm:p-8">
              {aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[var(--text-secondary)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {aboutInfoCards.map((card) => {
                const Icon = iconMap[card.iconName as keyof typeof iconMap];
                return (
                  <div
                    key={card.label}
                    className="thin-glow-border flex items-center gap-4 rounded-2xl bg-[var(--bg-card)] p-4 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#1E3A8A]/15 bg-[#1E3A8A]/8 text-[var(--brand-navy)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]">
                        {card.label}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[var(--text-main)]">
                        {card.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

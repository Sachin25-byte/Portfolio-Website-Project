"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  GraduationCap,
  Mail,
  Sparkles,
} from "lucide-react";
import { heroIndicators } from "@/data/portfolioData";
import { siteConfig } from "@/data/siteConfig";
import { LaptopDashboardMockup } from "@/components/LaptopDashboardMockup";

const heroHighlights = [
  {
    value: "4+ Years",
    label: "Teaching Experience",
    icon: GraduationCap,
  },
  {
    value: "IANT Palanpur",
    label: "Computer Faculty (Apr 2022 – Present)",
    icon: Building2,
  },
  {
    value: "4 Sample Workbooks",
    label: "Interactive Excel Case Studies",
    icon: FileSpreadsheet,
  },
  {
    value: "Excel & Analytics",
    label: "Cleaning, Reporting & Dashboards",
    icon: BarChart3,
  },
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle Slate Dot Grid & Soft Navy/Teal Ambient Accents */}
      <div className="analytics-grid-bg pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#1E3A8A]/8 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#0D9488]/8 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/30 bg-[#0D9488]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] text-[#0D9488]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>DATA ANALYSIS • EXCEL • REPORTING</span>
            </div>

            <p className="mt-5 text-base font-medium text-[var(--text-secondary)] sm:text-lg">
              Hi, I&apos;m{" "}
              <span className="font-bold text-[var(--brand-navy)]">
                {siteConfig.name}
              </span>
            </p>

            <h1 className="mt-2 text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--text-main)] sm:text-5xl xl:text-[52px]">
              I Turn{" "}
              <span className="text-[var(--brand-navy)]">Raw Data</span> Into Clear{" "}
              <span className="text-[var(--accent-teal)]">Business Decisions.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              I analyze, organize and visualize data using Microsoft Excel to help
              individuals and businesses generate meaningful insights and make
              better decisions.
            </p>

            {/* Primary Teal CTA + Secondary Navy Outline CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0D9488]/20 transition-all hover:-translate-y-0.5 hover:bg-[#0F766E]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#1E3A8A]/30 bg-[var(--bg-card)] px-6 py-3.5 text-sm font-semibold text-[var(--brand-navy)] shadow-sm transition-all hover:border-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Skill Indicators */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:max-w-lg">
              {heroIndicators.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-main)] shadow-xs sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Clean Framed Portrait + Sales Performance Dashboard */}
          <div className="space-y-5 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55 }}
              className="mx-auto w-full max-w-[460px] rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 shadow-lg shadow-[#1E3A8A]/10"
            >
              <div className="relative aspect-[466/324] w-full overflow-hidden rounded-2xl bg-[#0B0D11]">
                <Image
                  src="/images/gautam-portrait.jpg"
                  alt="Gautam Parmar — Data Analyst & Excel Specialist"
                  fill
                  priority
                  className="object-contain object-center"
                />
              </div>
            </motion.div>

            {/* Sales Performance Dashboard Preview */}
            <LaptopDashboardMockup />
          </div>
        </div>

        {/* 4-Column Horizontal Highlights Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--border-subtle)] lg:p-5"
        >
          {heroHighlights.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.value}
                className={`flex items-center gap-3.5 ${
                  idx > 0 ? "lg:pl-5" : ""
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1E3A8A]/15 bg-[#1E3A8A]/8 text-[var(--brand-navy)]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--text-main)] sm:text-base">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

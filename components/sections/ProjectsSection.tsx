"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Database,
  Download,
  Target,
} from "lucide-react";
import { projectsList } from "@/data/projectsData";
import { SectionHeader } from "@/components/SectionHeader";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Sample / Demonstration Projects"
          title="Featured Work — Sample Projects"
          highlight="Sample Projects"
          description="Four interactive sample analytics projects demonstrating data cleaning, spreadsheet formatting, dashboard creation, and business insights using illustrative sample datasets."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {projectsList.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="thin-glow-border group flex flex-col overflow-hidden rounded-3xl bg-[var(--bg-card)] transition-all"
            >
              {/* Cover Image */}
              <div className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  width={800}
                  height={460}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] sm:h-64"
                />
                <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#1E3A8A] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-white shadow-sm">
                    {project.number}
                  </span>
                  <span className="rounded-full border border-[#0D9488]/35 bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0D9488] shadow-sm">
                    Sample Project
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[var(--text-main)] sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>

                  {/* Tools */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-[#1E3A8A]/15 bg-[#1E3A8A]/6 px-2.5 py-1 text-xs font-semibold text-[var(--brand-navy)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {/* Objective & Dataset Preview */}
                  <div className="mt-5 space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-xs">
                    <div className="flex items-start gap-2.5">
                      <Target className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-navy)]" />
                      <div>
                        <span className="font-semibold text-[var(--text-main)]">
                          Objective:{" "}
                        </span>
                        <span className="text-[var(--text-secondary)]">
                          {project.objective}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Database className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                      <div>
                        <span className="font-semibold text-[var(--text-main)]">
                          Dataset Preview:{" "}
                        </span>
                        <span className="text-[var(--text-secondary)]">
                          {project.datasetPreviewSummary}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
                      <div>
                        <span className="font-semibold text-[var(--text-main)]">
                          Analysis &amp; Results:{" "}
                        </span>
                        <span className="text-[var(--text-secondary)]">
                          {project.results
                            .map((r) => `${r.label}: ${r.value}`)
                            .join(" • ")}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0F766E]"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={project.sampleFileHref}
                    download={project.sampleFileName}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#1E3A8A]/25 bg-[var(--bg-primary)] px-4 py-3 text-sm font-semibold text-[var(--brand-navy)] transition-colors hover:border-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Sample File</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

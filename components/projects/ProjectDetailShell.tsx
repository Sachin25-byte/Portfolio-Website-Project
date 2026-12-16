import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Target,
} from "lucide-react";
import { ProjectMeta, projectsList } from "@/data/projectsData";

interface ProjectDetailShellProps {
  project: ProjectMeta;
  children: React.ReactNode;
}

export function ProjectDetailShell({
  project,
  children,
}: ProjectDetailShellProps) {
  const currentIndex = projectsList.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIndex > 0 ? projectsList[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projectsList.length - 1
      ? projectsList[currentIndex + 1]
      : null;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pb-20">
      {/* Top Banner */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-teal)] transition-colors hover:text-[var(--brand-navy)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Sample Projects</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#1E3A8A] px-3.5 py-1 font-mono text-xs font-semibold text-white">
              {project.number}
            </span>
            <span className="rounded-full border border-[#0D9488]/30 bg-[#0D9488]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              {project.badge}
            </span>
          </div>

          <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-4xl lg:text-[42px]">
                {project.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-[#1E3A8A]/15 bg-[var(--bg-card)] px-3 py-1 text-xs font-semibold text-[var(--brand-navy)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <a
                href={project.sampleFileHref}
                download={project.sampleFileName}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#0D9488] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0D9488]/20 transition-all hover:bg-[#0F766E] lg:w-auto"
              >
                <Download className="h-4 w-4" />
                <span>Download {project.sampleFileName}</span>
              </a>
              <p className="text-xs text-[var(--text-secondary)] lg:text-right">
                Illustrative sample workbook (.xlsx) with live Excel formulas
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-12 sm:px-6 lg:px-8">
        {/* Objective + Results Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 lg:col-span-5">
            <div className="flex items-center gap-2.5 text-sm font-bold text-[var(--brand-navy)]">
              <Target className="h-4 w-4 text-[#0D9488]" />
              <span>Project Objective</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.objective}
            </p>
            <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5 text-xs text-[var(--text-secondary)]">
              <strong className="text-[var(--text-main)]">Dataset Scope: </strong>
              {project.datasetPreviewSummary}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {project.results.map((res) => (
              <div
                key={res.label}
                className="thin-glow-border rounded-2xl bg-[var(--bg-card)] p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  {res.label}
                </p>
                <p className="mt-2 font-mono text-2xl font-bold text-[var(--brand-navy)]">
                  {res.value}
                </p>
                {res.note && (
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {res.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Project Visualization / Workspace */}
        <section aria-label="Interactive Sample Preview">{children}</section>

        {/* Analysis Process */}
        <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <FileSpreadsheet className="h-5 w-5 text-[#0D9488]" />
            <h2 className="text-xl font-bold text-[var(--text-main)]">
              Excel Workflow &amp; Analysis Process
            </h2>
          </div>
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {project.analysisProcess.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1E3A8A]/10 font-mono text-xs font-bold text-[var(--brand-navy)]">
                  0{i + 1}
                </span>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
              <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
              <span>
                Note: All figures and records shown here are illustrative sample
                demonstration data.
              </span>
            </div>
            <a
              href={project.sampleFileHref}
              download={project.sampleFileName}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D9488] hover:underline"
            >
              <Download className="h-4 w-4" />
              <span>Download {project.sampleFileName}</span>
            </a>
          </div>
        </div>

        {/* Prev / Next Project Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--brand-navy)] transition-colors hover:border-[#0D9488] hover:text-[#0D9488]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{prevProject.shortTitle}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--brand-navy)] transition-colors hover:border-[#0D9488] hover:text-[#0D9488]"
            >
              <span>{nextProject.shortTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsList, ProjectSlug } from "@/data/projectsData";
import { ProjectDetailShell } from "@/components/projects/ProjectDetailShell";
import { DataCleaningInteractive } from "@/components/projects/DataCleaningInteractive";
import { DataFormattingInteractive } from "@/components/projects/DataFormattingInteractive";
import { SalesDashboardInteractive } from "@/components/projects/SalesDashboardInteractive";
import { BusinessAnalysisInteractive } from "@/components/projects/BusinessAnalysisInteractive";

export function generateStaticParams(): { slug: ProjectSlug }[] {
  return projectsList.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsList.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} — Sample Project`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = projectsList.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <ProjectDetailShell project={project}>
      {project.slug === "data-cleaning" && <DataCleaningInteractive />}
      {project.slug === "data-formatting" && <DataFormattingInteractive />}
      {project.slug === "sales-dashboard" && <SalesDashboardInteractive />}
      {project.slug === "business-analysis" && <BusinessAnalysisInteractive />}
    </ProjectDetailShell>
  );
}

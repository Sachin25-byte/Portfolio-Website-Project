"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}: SectionHeaderProps) {
  const alignment =
    align === "center" ? "mx-auto text-center items-center" : "text-left items-start";

  const renderTitle = () => {
    if (!highlight || !title.includes(highlight)) {
      return title;
    }
    const parts = title.split(highlight);
    return (
      <>
        {parts[0]}
        <span className="text-[var(--brand-navy)]">{highlight}</span>
        {parts.slice(1).join(highlight)}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className={`flex max-w-2xl flex-col gap-3 ${alignment}`}
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-teal)]/30 bg-[var(--accent-teal)]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-teal)]">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-teal)]" />
        {eyebrow}
      </span>
      <h2 className="text-3xl font-bold tracking-tight text-[var(--text-main)] sm:text-4xl">
        {renderTitle()}
      </h2>
      {description && (
        <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}

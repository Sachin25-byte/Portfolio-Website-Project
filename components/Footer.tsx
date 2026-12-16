"use client";

import React from "react";
import Link from "next/link";
import { navItems, siteConfig } from "@/data/siteConfig";
import { ExternalLink, Mail, MapPin } from "lucide-react";

export function Footer() {
  const hasFiverr = Boolean(siteConfig.contact.fiverrUrl);
  const hasLinkedIn = Boolean(siteConfig.contact.linkedinUrl);

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] text-sm font-extrabold text-white shadow-sm">
                {siteConfig.initials}
              </span>
              <div>
                <p className="text-base font-bold text-[var(--text-main)]">
                  {siteConfig.name}
                </p>
                <p className="text-xs font-semibold text-[var(--accent-teal)]">
                  {siteConfig.title}
                </p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              {siteConfig.objective}
            </p>
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--brand-navy)]" />
              <span>{siteConfig.location}</span>
            </div>
            {siteConfig.contact.emailConfigured && siteConfig.contact.emailAddress && (
              <div className="flex items-center gap-1.5 text-xs">
                <Mail className="h-3.5 w-3.5 text-[#0D9488]" />
                <a
                  href={`mailto:${siteConfig.contact.emailAddress}`}
                  className="font-medium text-[var(--brand-navy)] hover:text-[#0D9488] hover:underline"
                >
                  {siteConfig.contact.emailAddress}
                </a>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--brand-navy)]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-teal)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Profiles & Config */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--brand-navy)]">
              Connect
            </h3>
            <div className="mt-4 flex flex-wrap gap-3">
              {hasFiverr ? (
                <a
                  href={siteConfig.contact.fiverrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
                >
                  <span>Fiverr</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)]"
                >
                  <span>Fiverr (Link Configurable)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              )}

              {hasLinkedIn ? (
                <a
                  href={siteConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-main)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)]"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  href="/#contact"
                  title="LinkedIn profile URL can be configured in data/siteConfig.ts"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--text-main)]"
                >
                  <span>LinkedIn (Link Configurable)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
            <p className="mt-3 text-xs text-[var(--text-secondary)]">
              All showcased datasets and dashboards are illustrative sample projects.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p>{siteConfig.title} • {siteConfig.shortLocation}</p>
        </div>
      </div>
    </footer>
  );
}

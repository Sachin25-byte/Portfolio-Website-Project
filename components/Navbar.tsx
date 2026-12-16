"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { navItems, siteConfig } from "@/data/siteConfig";
import { useTheme } from "./ThemeProvider";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      if (pathname !== "/") return;
      const scrollPos = window.scrollY + 130;
      let current = "home";
      for (const item of navItems) {
        const el = document.getElementById(item.sectionId);
        if (el && el.offsetTop <= scrollPos) {
          current = item.sectionId;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setMobileOpenPath(null);
    if (pathname === "/") {
      e.preventDefault();
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        setActiveSection(sectionId);
      }
    }
  };

  const isItemActive = (sectionId: string) => {
    if (pathname.startsWith("/projects")) {
      return sectionId === "projects";
    }
    return pathname === "/" && activeSection === sectionId;
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-panel border-b border-[var(--border-subtle)] shadow-sm"
          : "bg-[var(--bg-card)]/90 backdrop-blur-md border-b border-[var(--border-subtle)]"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="GP — Gautam Parmar Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] text-sm font-extrabold tracking-tight text-white shadow-sm transition-transform duration-200 group-hover:scale-95">
            GP
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-[var(--text-main)] sm:text-base">
              {siteConfig.name}
            </span>
            <span className="hidden text-[11px] font-medium text-[var(--accent-teal)] sm:block">
              {siteConfig.title}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isItemActive(item.sectionId);
            return (
              <Link
                key={item.sectionId}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.sectionId)}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[var(--brand-navy)] font-semibold"
                    : "text-[var(--text-secondary)] hover:text-[var(--brand-navy)]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-3 -bottom-[2px] h-[2px] rounded-full bg-[var(--accent-teal)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)]"
          >
            {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="hidden items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0F766E] sm:inline-flex"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-main)] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-card)] lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1 px-4 py-4">
              {navItems.map((item) => {
                const active = isItemActive(item.sectionId);
                return (
                  <Link
                    key={item.sectionId}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.sectionId)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#0D9488]/10 text-[#0D9488] border border-[#0D9488]/30 font-semibold"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-2 w-2 rounded-full bg-[#0D9488]" />}
                  </Link>
                );
              })}
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-3 text-sm font-semibold text-white"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

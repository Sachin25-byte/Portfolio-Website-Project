"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Send,
  Settings,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { SectionHeader } from "@/components/SectionHeader";

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "success" | "config-required" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a brief subject.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please describe your requirement (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus({ type: "idle", message: "" });
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        delivered?: boolean;
        configured?: boolean;
        message?: string;
      };

      if (!res.ok) {
        setSubmitStatus({
          type: "error",
          message:
            data.message || "Validation failed. Please review your fields and try again.",
        });
      } else if (data.configured && data.delivered) {
        setSubmitStatus({
          type: "success",
          message:
            data.message || "Your message has been sent successfully. Thank you!",
        });
        setForm({ fullName: "", email: "", subject: "", message: "" });
      } else {
        setSubmitStatus({
          type: "config-required",
          message:
            data.message ||
            "Form validation succeeded! No live email backend is configured yet — connect Resend, Formspree, or SMTP in /api/contact to deliver messages.",
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Unable to reach the contact handler right now. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const hasFiverr = Boolean(siteConfig.contact.fiverrUrl);
  const hasLinkedIn = Boolean(siteConfig.contact.linkedinUrl);

  return (
    <section
      id="contact"
      className="relative bg-[var(--bg-secondary)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Work Together"
          highlight="Work Together"
          description="Have an Excel, data analysis or computer training requirement? Let's discuss your project."
        />

        {/* Deep Navy & Teal Executive CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#1E3A8A] p-6 text-white shadow-xl shadow-[#1E3A8A]/15 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#5EEAD4]">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold sm:text-2xl">
                Ready to organize &amp; visualize your data?
              </h3>
              <p className="mt-1 text-sm text-blue-100">
                Message me directly below or connect via Fiverr for Excel projects.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => nameInputRef.current?.focus()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#0F766E]"
            >
              <span>Contact Me</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            {hasFiverr && (
              <a
                href={siteConfig.contact.fiverrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#1E3A8A]"
              >
                <span>Hire on Fiverr</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </motion.div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left Details Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[var(--text-main)]">
                Direct Channels &amp; Profiles
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Reach out for Excel data cleaning, spreadsheet formatting, interactive
                dashboards, business reporting, or practical computer training.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {hasFiverr ? (
                  <a
                    href={siteConfig.contact.fiverrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
                  >
                    <span>Fiverr</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    title="Configure fiverrUrl in data/siteConfig.ts"
                    className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)]"
                  >
                    <span>Fiverr</span>
                    <Settings className="h-3.5 w-3.5 text-[#0D9488]" />
                  </span>
                )}

                {hasLinkedIn ? (
                  <a
                    href={siteConfig.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm font-semibold text-[var(--brand-navy)] transition-colors hover:border-[#1E3A8A]"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : (
                  <span
                    title="Configure linkedinUrl in data/siteConfig.ts"
                    className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)]"
                  >
                    <span>LinkedIn (Configurable)</span>
                    <Settings className="h-3.5 w-3.5 text-[var(--brand-navy)]" />
                  </span>
                )}
              </div>

              <div className="mt-6 space-y-3 border-t border-[var(--border-subtle)] pt-5 text-sm">
                <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--brand-navy)]" />
                  <span>{siteConfig.location}</span>
                </div>
                <div className="flex items-center gap-3 text-[var(--text-secondary)]">
                  <Mail className="h-4 w-4 shrink-0 text-[#0D9488]" />
                  {siteConfig.contact.emailConfigured && siteConfig.contact.emailAddress ? (
                    <a
                      href={`mailto:${siteConfig.contact.emailAddress}`}
                      className="font-medium text-[var(--brand-navy)] underline-offset-4 hover:text-[#0D9488] hover:underline"
                    >
                      {siteConfig.contact.emailAddress}
                    </a>
                  ) : (
                    <span>Email address configurable in data/siteConfig.ts</span>
                  )}
                </div>
              </div>
            </div>

            {/* Honest Backend Configuration Notice */}
            <div className="rounded-2xl border border-[#1E3A8A]/20 bg-[var(--bg-card)] p-4 text-xs leading-relaxed text-[var(--text-secondary)] shadow-xs">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-navy)]" />
                <div>
                  <p className="font-semibold text-[var(--text-main)]">
                    Contact &amp; Email Setup
                  </p>
                  <p className="mt-1">
                    Direct email is active via{" "}
                    <a
                      href={`mailto:${siteConfig.contact.emailAddress}`}
                      className="font-semibold text-[#0D9488] hover:underline"
                    >
                      {siteConfig.contact.emailAddress}
                    </a>
                    . For direct in-page form delivery without opening an email app, set{" "}
                    <code className="font-mono font-semibold text-[var(--brand-navy)]">
                      RESEND_API_KEY
                    </code>{" "}
                    and{" "}
                    <code className="font-mono font-semibold text-[var(--brand-navy)]">
                      CONTACT_TO_EMAIL
                    </code>{" "}
                    in{" "}
                    <code className="font-mono font-semibold text-[var(--brand-navy)]">
                      .env.local
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Functional Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="thin-glow-border rounded-3xl bg-[var(--bg-card)] p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--brand-navy)]"
                  >
                    Full Name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm({ ...form, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Enter your full name"
                    className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#0D9488] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-600">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--brand-navy)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#0D9488] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold uppercase tracking-wider text-[var(--brand-navy)]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Excel Dashboard / Data Cleaning / Training Inquiry"
                  className="mt-2 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#0D9488] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-600">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-[var(--brand-navy)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share details about your spreadsheet, dataset, or training goals..."
                  className="mt-2 w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-main)] placeholder:text-[var(--text-secondary)]/60 focus:border-[#0D9488] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600">{errors.message}</p>
                )}
              </div>

              {/* Status Banner */}
              {submitStatus.type !== "idle" && (
                <div
                  role="status"
                  className={`mt-5 flex flex-col gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
                    submitStatus.type === "success"
                      ? "border-emerald-600/30 bg-emerald-50 text-emerald-800"
                      : submitStatus.type === "config-required"
                        ? "border-[#1E3A8A]/25 bg-blue-50 text-[#1E3A8A]"
                        : "border-rose-600/30 bg-rose-50 text-rose-800"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {submitStatus.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : submitStatus.type === "config-required" ? (
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                    )}
                    <span>{submitStatus.message}</span>
                  </div>
                  {submitStatus.type === "config-required" &&
                    siteConfig.contact.emailAddress && (
                      <div>
                        <a
                          href={`mailto:${siteConfig.contact.emailAddress}?subject=${encodeURIComponent(
                            form.subject
                          )}&body=${encodeURIComponent(
                            `Name: ${form.fullName}\nEmail: ${form.email}\n\n${form.message}`
                          )}`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Send via Email App ({siteConfig.contact.emailAddress})</span>
                        </a>
                      </div>
                    )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-[#0D9488]/20 transition-all hover:bg-[#0F766E] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? "Sending..." : "Send Message"}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

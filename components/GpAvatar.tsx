import React from "react";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";

interface GpAvatarProps {
  size?: "md" | "lg";
}

export function GpAvatar({ size = "lg" }: GpAvatarProps) {
  const containerSize =
    size === "lg" ? "aspect-[466/324] w-full max-w-[360px]" : "h-24 w-24";

  if (siteConfig.profileImage) {
    return (
      <div className="w-full max-w-[360px] rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2 shadow-md">
        <div
          className={`relative overflow-hidden rounded-2xl bg-[#0B0D11] ${containerSize}`}
        >
          <Image
            src={siteConfig.profileImage}
            alt={siteConfig.name}
            fill
            className="object-contain object-center"
            priority
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center rounded-3xl bg-gradient-to-br from-[#1E3A8A] to-[#0D9488] p-[2px] shadow-md ${containerSize}`}
      aria-label="GP Initials Avatar"
    >
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[22px] bg-[var(--bg-card)]">
        <span className="gradient-text-primary text-5xl font-extrabold tracking-tighter sm:text-6xl">
          {siteConfig.initials}
        </span>
        <span className="mt-2 rounded-full border border-[#0D9488]/30 bg-[#0D9488]/10 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#0D9488]">
          Data Analyst
        </span>
      </div>
    </div>
  );
}

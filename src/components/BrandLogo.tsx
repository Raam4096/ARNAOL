import React from "react";
import { brandConfig } from "@/config/brand";

interface BrandLogoProps {
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ showTagline = false, size = "md" }: BrandLogoProps) {
  const iconDimensions =
    size === "sm" ? "h-8 w-8" : size === "lg" ? "h-11 w-11" : "h-9 w-9";

  const words = brandConfig.name.split(" ");
  const primaryWord = words[0] ?? brandConfig.name;
  const secondaryWord = words.slice(1).join(" ");

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative flex ${iconDimensions} shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-[#080E1E] shadow-sm shadow-blue-500/15`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 64 64" className="h-full w-full p-1" fill="none">
          <defs>
            <linearGradient
              id="brand-hex-grad"
              x1="10"
              y1="10"
              x2="54"
              y2="54"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <path
            d="M32 10L51 21V43L32 54L13 43V21L32 10Z"
            stroke="url(#brand-hex-grad)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M22.5 41L32 21L41.5 41"
            stroke="#F8FAFC"
            strokeWidth="3.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M26 35H38"
            stroke="url(#brand-hex-grad)"
            strokeWidth="2.75"
            strokeLinecap="round"
          />
          <circle cx="32" cy="10" r="3.2" fill="#3B82F6" />
          <circle cx="51" cy="43" r="3.2" fill="#06B6D4" />
          <circle cx="13" cy="43" r="3.2" fill="#8B5CF6" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-white">
          {primaryWord}
          {secondaryWord ? (
            <span className="ml-1.5 font-mono text-xs sm:text-sm font-medium tracking-[0.18em] text-blue-600 dark:text-cyan-400">
              {secondaryWord}
            </span>
          ) : null}
        </span>
        {showTagline ? (
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            {brandConfig.tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}

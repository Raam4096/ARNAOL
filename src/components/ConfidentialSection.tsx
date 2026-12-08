import React from "react";
import Link from "next/link";
import { ArrowRight, Lock, Shield, TerminalSquare } from "lucide-react";
import { brandConfig } from "@/config/brand";

export function ConfidentialSection() {
  const icons = [TerminalSquare, Shield, Lock];

  return (
    <section className="py-20 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#070B16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1222] p-8 sm:p-12 shadow-xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-violet-700 dark:text-violet-300">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Private & NDA Engineering</span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                {brandConfig.confidentialWork.title}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {brandConfig.confidentialWork.description}
              </p>

              <div className="mt-6">
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-900 dark:text-white hover:border-violet-500/50 transition-colors"
                >
                  <span>Request a Technical Walkthrough</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid gap-4">
              {brandConfig.confidentialWork.categories.map((item, idx) => {
                const Icon = icons[idx] ?? Lock;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-[#070C18] p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-600 dark:text-violet-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

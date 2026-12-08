"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import { developmentProcess } from "@/data/process";
import { brandConfig } from "@/config/brand";

export function ProcessSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = developmentProcess[activeStepIndex] ?? developmentProcess[0];

  return (
    <section
      id="process"
      className="py-20 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#070B16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Development Process */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
            Our Development Process
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            From Idea to Production in Five Clear Phases
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Select each stage of our connected delivery timeline to see how we structure requirements, architecture, development, and ongoing support.
          </p>
        </div>

        {/* Interactive Connected Timeline */}
        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Development workflow steps"
            className="relative grid gap-3 sm:grid-cols-5"
          >
            {developmentProcess.map((step, index) => {
              const isActive = index === activeStepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`process-panel-${step.id}`}
                  id={`process-tab-${step.id}`}
                  onClick={() => setActiveStepIndex(index)}
                  className={`relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                    isActive
                      ? "border-blue-500 bg-white dark:bg-[#0D1528] shadow-lg shadow-blue-500/10"
                      : "border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0B1120] hover:border-blue-500/40"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isActive
                          ? "text-blue-600 dark:text-cyan-400"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive
                          ? "bg-blue-500 ring-4 ring-blue-500/20"
                          : "bg-slate-300 dark:bg-slate-700"
                      }`}
                    />
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-slate-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {step.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail Card */}
          <motion.div
            key={currentStep.id}
            id={`process-panel-${currentStep.id}`}
            role="tabpanel"
            aria-labelledby={`process-tab-${currentStep.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-5 rounded-2xl border border-blue-500/30 bg-white dark:bg-[#0B1222] p-6 sm:p-8 shadow-sm"
          >
            <div className="grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <span className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                  Phase {currentStep.stepNumber} — {currentStep.title}
                </span>
                <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                  {currentStep.summary}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {currentStep.details}
                </p>
              </div>
              <div className="md:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070C18] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 mb-2.5">
                  Phase Deliverables
                </p>
                <ul className="space-y-2">
                  {currentStep.outputs.map((out) => (
                    <li
                      key={out}
                      className="flex items-center gap-2 text-xs font-medium text-slate-800 dark:text-slate-200"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-cyan-500"
                        aria-hidden="true"
                      />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Why Work With Us */}
        <div className="mt-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Why Work With Us?</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Focused Engineering Without Agency Overhead
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {brandConfig.whyWorkWithUs.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-5"
              >
                <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Cloud,
  Globe,
  Layers,
  LayoutDashboard,
  Smartphone,
  Terminal,
  Workflow,
} from "lucide-react";
import {
  servicesData,
  type ServiceIconKey,
  type ServiceItem,
} from "@/data/services";
import type { ProjectTypeOption } from "@/config/contact";

const iconMap: Record<ServiceIconKey, React.ComponentType<{ className?: string }>> = {
  layers: Layers,
  layout: LayoutDashboard,
  smartphone: Smartphone,
  bot: Bot,
  workflow: Workflow,
  cloud: Cloud,
  barChart: BarChart3,
  globe: Globe,
  terminal: Terminal,
};

interface ServicesSectionProps {
  onSelectProjectType: (projectType: ProjectTypeOption) => void;
}

export function ServicesSection({ onSelectProjectType }: ServicesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(servicesData[0].id);
  const activeService =
    servicesData.find((s) => s.id === selectedId) ?? servicesData[0];
  const ActiveIcon = iconMap[activeService.icon];

  const handleRequestService = (service: ServiceItem) => {
    onSelectProjectType(service.contactProjectType);
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#070B16]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
              Services & Solutions
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Interactive Capabilities Explorer
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Select any of our 9 service areas on the left to inspect its engineering approach, deliverables, stack, and business problems solved.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            9 Specialized Delivery Areas
          </span>
        </div>

        {/* Master-Detail Split Interactive Explorer */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 items-start">
          {/* Selector Grid */}
          <div
            role="tablist"
            aria-label="Service categories"
            className="lg:col-span-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
          >
            {servicesData.map((service) => {
              const Icon = iconMap[service.icon];
              const isSelected = service.id === activeService.id;

              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(service.id)}
                  className={`group flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-blue-500 bg-white dark:bg-[#0E172E] shadow-lg shadow-blue-500/10 scale-[1.01]"
                      : "border-slate-200/90 dark:border-slate-800 bg-white/85 dark:bg-[#0B1120] hover:border-blue-500/40 hover:-translate-y-0.5"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                        isSelected
                          ? "border-blue-500/40 bg-blue-600 text-white"
                          : "border-blue-500/20 bg-blue-500/10 text-blue-600 dark:text-cyan-300"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    {isSelected ? (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                        Active
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-3.5 font-display text-sm font-bold text-slate-950 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {service.shortDescription}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Sticky Detail Inspector Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl border border-blue-500/35 bg-white dark:bg-[#0B1222] p-6 sm:p-7 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-600 text-white shadow-md shadow-blue-600/20">
                    <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
                      Service Blueprint
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                      {activeService.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {activeService.detailedExplanation}
                </p>

                <div className="mt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                    Key Deliverables
                  </p>
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {activeService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-slate-800 dark:text-slate-200"
                      >
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-cyan-500"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                    Business Problems Solved
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {activeService.problemsSolved.map((problem) => (
                      <li
                        key={problem}
                        className="text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                      >
                        • {problem}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                    Technologies Involved
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeService.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => handleRequestService(activeService)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-5 py-3 text-xs font-semibold text-white shadow-md shadow-blue-600/20 hover:brightness-110 transition-all"
                  >
                    <span>{activeService.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

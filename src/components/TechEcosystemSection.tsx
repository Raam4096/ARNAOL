"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Search } from "lucide-react";
import { technologyCategories } from "@/data/technologies";
import { teamMembers, type MemberId } from "@/data/team";
import { filterTechnologyCategories } from "@/lib/portfolioFilters";

export function TechEcosystemSection() {
  const [selectedMember, setSelectedMember] = useState<MemberId | "all">("all");
  const [techQuery, setTechQuery] = useState("");
  const [highlightedTech, setHighlightedTech] = useState<string | null>(null);

  const getMember = (id: MemberId) => teamMembers.find((m) => m.id === id);

  const visibleCategories = useMemo(
    () =>
      filterTechnologyCategories(
        technologyCategories,
        selectedMember,
        techQuery
      ),
    [selectedMember, techQuery]
  );

  return (
    <section
      id="stack"
      className="py-20 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
              Technology Ecosystem
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Specialized Expertise Across 9 Engineering Domains
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Filter by developer or search any stack item to see exact specialist ownership across our team.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
            <search className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={techQuery}
                onChange={(e) => setTechQuery(e.target.value)}
                placeholder="Search stack..."
                aria-label="Search technology ecosystem"
                className="w-full sm:w-44 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] pl-8 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400"
              />
            </search>

            {/* Member Specialization Filter */}
            <div
              role="group"
              aria-label="Filter technologies by team member"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                onClick={() => setSelectedMember("all")}
                aria-pressed={selectedMember === "all"}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  selectedMember === "all"
                    ? "border-blue-500 bg-blue-600 text-white"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
                }`}
              >
                All Team
              </button>
              {teamMembers.map((member) => {
                const active = selectedMember === member.id;
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => setSelectedMember(member.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "border-slate-950 dark:border-white bg-slate-900 dark:bg-white text-white dark:text-slate-950"
                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-400"
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: member.accentColor }}
                    />
                    <span>{member.name.split(" ")[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.25, delay: idx * 0.02 }}
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-5 hover:border-blue-500/35 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                  {category.label}
                </h3>
                <Cpu className="h-4 w-4 text-blue-500/80" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {category.description}
              </p>

              <div className="mt-4 space-y-2">
                {category.matchingItems.map((tech) => {
                  const isHighlighted = highlightedTech === tech.name;
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      onClick={() =>
                        setHighlightedTech(isHighlighted ? null : tech.name)
                      }
                      aria-pressed={isHighlighted}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-all ${
                        isHighlighted
                          ? "border-blue-500 bg-blue-500/10"
                          : "border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-[#070C18] hover:border-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
                        {tech.name}
                      </span>
                      <div className="flex items-center gap-1">
                        {tech.owners.map((ownerId) => {
                          const owner = getMember(ownerId);
                          if (!owner) return null;
                          return (
                            <span
                              key={ownerId}
                              title={owner.name}
                              className="inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-[9px] font-bold text-white"
                              style={{ backgroundColor: owner.accentColor }}
                            >
                              {owner.initials}
                            </span>
                          );
                        })}
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Users,
} from "lucide-react";
import { LinkedInIcon } from "./BrandIcons";
import { brandConfig } from "@/config/brand";
import { teamMembers, type TeamMember } from "@/data/team";

type MemberTab = "overview" | "skills" | "contributions";

function TeamAvatar({ member }: { member: TeamMember }) {
  if (member.avatarUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={member.avatarUrl}
        alt={member.name}
        className="h-16 w-16 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
      />
    );
  }

  return (
    <div
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border font-display text-xl font-bold tracking-tight text-white shadow-inner"
      style={{
        background: `linear-gradient(135deg, ${member.accentColor}, #0f172a)`,
        borderColor: `${member.accentColor}66`,
      }}
      aria-label={`${member.name} avatar placeholder`}
    >
      {member.initials}
    </div>
  );
}

function TeamMemberCard({ member }: { member: TeamMember }) {
  const [activeTab, setActiveTab] = useState<MemberTab>("overview");

  const tabs: { id: MemberTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "skills", label: `Skills (${member.skillGroups.length})` },
    { id: "contributions", label: "Impact" },
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
      className={`group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0D1426] p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl ${member.accentBorderClass}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-2xl bg-gradient-to-b ${member.accentGlowClass} opacity-60 transition-opacity group-hover:opacity-90`}
      />

      <div className="relative">
        <div className="flex items-center gap-4">
          <TeamAvatar member={member} />
          <div>
            <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              {member.name}
            </h3>
            <span
              className={`mt-1 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${member.accentBadgeClass}`}
            >
              {member.shortRole}
            </span>
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          {member.designation}
        </p>

        <div className="mt-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/90 dark:bg-[#080D1B] p-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
            <Briefcase
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: member.accentColor }}
              aria-hidden="true"
            />
            <span>{member.currentExperience.role}</span>
          </div>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {member.currentExperience.organization} •{" "}
            {member.currentExperience.period}
          </p>
        </div>

        {/* Interactive Card Tabs */}
        <div
          role="tablist"
          aria-label={`${member.name} profile sections`}
          className="mt-4 grid grid-cols-3 gap-1 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070B16] p-1"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-all ${
                  isActive
                    ? "bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Animated Tab Panel */}
        <div className="mt-4 min-h-[210px]">
          <AnimatePresence mode="wait">
            {activeTab === "overview" ? (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="space-y-4"
              >
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {member.focusSummary}
                </p>
                <div className="space-y-2.5">
                  {member.skillGroups.slice(0, 2).map((group) => (
                    <div key={group.category}>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                        {group.category}
                      </p>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/90 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : null}

            {activeTab === "skills" ? (
              <motion.div
                key="skills"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="space-y-3 max-h-64 overflow-y-auto pr-1"
              >
                {member.skillGroups.map((group) => (
                  <div key={group.category}>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      {group.category}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/90 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : null}

            {activeTab === "contributions" ? (
              <motion.div
                key="contributions"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400 mb-2">
                  Major Contributions
                </p>
                <ul className="space-y-2">
                  {member.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: member.accentColor }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <div className="relative mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
          {member.highlights.length} Key Contributions
        </span>

        {member.links.linkedin ? (
          <a
            href={member.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-500/50 transition-colors"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            <span>LinkedIn</span>
            <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}

export function AboutTeamSection() {
  return (
    <section
      id="about"
      className="py-20 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
            About The Collective
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            {brandConfig.about.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {brandConfig.about.subtitle}
          </p>
        </div>

        {/* Highlights row */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {brandConfig.about.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-[#0B1120] p-4 hover:border-blue-500/35 transition-colors"
            >
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Transparent collaboration disclaimer */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-blue-500/25 bg-blue-500/5 px-4 py-3.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          <Users className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-slate-900 dark:text-white">
              Collaborative Team Model:
            </strong>{" "}
            {brandConfig.about.collaborationNote}
          </p>
        </div>

        {/* Three Interactive Developer Profile Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}

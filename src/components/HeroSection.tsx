"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";
import { brandConfig } from "@/config/brand";
import { teamMembers, type MemberId } from "@/data/team";

interface SystemNode {
  id: string;
  label: string;
  sublabel: string;
  stack: string;
  owners: MemberId[];
  targetSection: string;
  accent: string;
  dotColor: string;
  icon: React.ComponentType<{ className?: string }>;
}

const systemNodes: SystemNode[] = [
  {
    id: "fullstack",
    label: "Full-Stack Platforms",
    sublabel: ".NET 8 • Spring Boot • React / Next.js",
    stack: "Modular ERP systems, REST APIs, PostgreSQL & MySQL architectures",
    owners: ["janaki-ram", "anusha", "lokesh"],
    targetSection: "#projects",
    accent: "from-blue-500/20 to-blue-600/5 border-blue-500/50 text-blue-400",
    dotColor: "#3B82F6",
    icon: Layers,
  },
  {
    id: "ai",
    label: "AI Agents & LLMs",
    sublabel: "RCA Agents • Ollama • Sentiment NLP",
    stack: "Automated root-cause triage, chatbots, and intelligent workflows",
    owners: ["janaki-ram", "anusha"],
    targetSection: "#projects",
    accent:
      "from-violet-500/20 to-violet-600/5 border-violet-500/50 text-violet-400",
    dotColor: "#8B5CF6",
    icon: Bot,
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    sublabel: "Azure • AWS • Terraform • Docker",
    stack: "Serverless APIs, AD B2C portals, New Relic & Splunk telemetry",
    owners: ["janaki-ram"],
    targetSection: "#services",
    accent: "from-cyan-500/20 to-cyan-600/5 border-cyan-500/50 text-cyan-400",
    dotColor: "#06B6D4",
    icon: Cloud,
  },
  {
    id: "mobile",
    label: "Mobile Apps",
    sublabel: "Flutter • FlutterFlow • Firebase",
    stack: "Cross-platform Android/iOS workforce & customer applications",
    owners: ["lokesh"],
    targetSection: "#projects",
    accent: "from-sky-500/20 to-sky-600/5 border-sky-500/50 text-sky-400",
    dotColor: "#38BDF8",
    icon: Smartphone,
  },
  {
    id: "automation",
    label: "Workflow Automation",
    sublabel: "n8n • Airflow • Graph API • Puppeteer",
    stack: "Scheduled ETL pipelines, credential rotation & browser ops",
    owners: ["janaki-ram", "lokesh"],
    targetSection: "#services",
    accent:
      "from-indigo-500/20 to-indigo-600/5 border-indigo-500/50 text-indigo-400",
    dotColor: "#6366F1",
    icon: Workflow,
  },
  {
    id: "analytics",
    label: "Data & BI Systems",
    sublabel: "Tableau • Python • Pandas • SQL",
    stack: "Interactive logistics dashboards and operational intelligence",
    owners: ["anusha"],
    targetSection: "#projects",
    accent:
      "from-purple-500/20 to-purple-600/5 border-purple-500/50 text-purple-400",
    dotColor: "#A855F7",
    icon: Cpu,
  },
];

export function HeroSection() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("fullstack");
  const activeNode =
    systemNodes.find((n) => n.id === selectedNodeId) ?? systemNodes[0];

  const activeOwners = activeNode.owners
    .map((id) => teamMembers.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-studio-grid"
    >
      {/* Ambient layered gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-36 left-1/4 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="absolute top-12 right-1/5 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl" />
        <div className="absolute -bottom-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-700 dark:text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono uppercase tracking-wider">
                {brandConfig.tagline}
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl leading-[1.08]">
              {brandConfig.hero.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {brandConfig.hero.supportingText}
            </p>

            <p className="mt-3 max-w-2xl text-sm font-medium text-slate-500 dark:text-slate-400">
              {brandConfig.positioning}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:brightness-110 active:scale-[0.99] transition-all"
              >
                <span>{brandConfig.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-900/80 px-6 py-3.5 text-sm font-semibold text-slate-900 dark:text-slate-100 hover:border-blue-500/50 transition-colors"
              >
                <Code2 className="h-4 w-4 text-blue-500" aria-hidden="true" />
                <span>{brandConfig.hero.secondaryCta}</span>
              </Link>
            </div>

            {/* Capabilities strip */}
            <div className="mt-10 pt-8 border-t border-slate-200/80 dark:border-slate-800/80">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-3">
                Core Studio Capabilities
              </p>
              <div className="flex flex-wrap gap-2">
                {brandConfig.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 px-2.5 py-1 text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Connected Systems Blueprint */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/90 dark:bg-[#0B1120]/95 p-5 sm:p-6 shadow-2xl shadow-slate-950/10 dark:shadow-blue-950/20 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-blue-600 dark:text-cyan-400">
                    Interactive Systems Blueprint
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                    Click or Hover Any Engineering Layer
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  3 Engineers
                </span>
              </div>

              {/* Interactive Node Grid */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                {systemNodes.map((node) => {
                  const Icon = node.icon;
                  const active = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      onMouseEnter={() => setSelectedNodeId(node.id)}
                      aria-pressed={active}
                      className={`group relative flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                        active
                          ? `bg-gradient-to-br ${node.accent} shadow-sm scale-[1.01]`
                          : "border-slate-200/80 dark:border-slate-800/90 bg-slate-50/70 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <Icon
                          className={`h-4 w-4 ${
                            active
                              ? "text-current"
                              : "text-slate-500 dark:text-slate-400 group-hover:text-blue-500"
                          }`}
                        />
                        {active ? (
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: node.dotColor }}
                          />
                        ) : null}
                      </div>
                      <span className="mt-2 text-xs font-semibold text-slate-900 dark:text-white">
                        {node.label}
                      </span>
                      <span className="mt-0.5 line-clamp-1 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                        {node.sublabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Layer Detail Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-[#070B16] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400">
                      {activeNode.label}
                    </span>
                    <div className="flex items-center gap-1">
                      {activeOwners.map((owner) => (
                        <span
                          key={owner.id}
                          title={owner.name}
                          className="inline-flex h-5 w-5 items-center justify-center rounded-full font-mono text-[9px] font-bold text-white"
                          style={{ backgroundColor: owner.accentColor }}
                        >
                          {owner.initials}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {activeNode.stack}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400 truncate">
                      {activeNode.sublabel}
                    </span>
                    <Link
                      href={activeNode.targetSection}
                      className="inline-flex items-center gap-1 shrink-0 font-mono text-[11px] font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

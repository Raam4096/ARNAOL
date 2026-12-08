import React from "react";
import {
  Bot,
  CheckCircle2,
  Database,
  GitBranch,
  Globe,
  KeyRound,
  Lock,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";
import type { ProjectVisualKind } from "@/data/projects";

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  compact?: boolean;
}

export function ProjectVisual({ kind, compact = false }: ProjectVisualProps) {
  const heightClass = compact ? "h-44" : "h-64 sm:h-72";

  switch (kind) {
    case "ierp-demo":
      return (
        <div
          className={`${heightClass} w-full rounded-xl border border-blue-500/25 bg-[#070D1D] p-3.5 text-slate-200 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-blue-400">
              I-ERP Modular Workspace (Demo Preview)
            </span>
            <span className="rounded bg-blue-500/15 px-1.5 py-0.5 font-mono text-[9px] text-blue-300">
              .NET 8 + React
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            {["Catalog", "Inventory", "Billing"].map((mod) => (
              <div
                key={mod}
                className="rounded-lg border border-slate-800 bg-slate-900/90 p-2"
              >
                <div className="h-1.5 w-8 rounded bg-blue-500/60" />
                <p className="mt-1.5 text-[11px] font-semibold text-white">
                  {mod}
                </p>
                <div className="mt-1 h-1.5 w-full rounded bg-slate-800" />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-[10px] font-mono text-slate-400">
            <span>PostgreSQL Ledger Sync</span>
            <span className="text-emerald-400">REST API Active</span>
          </div>
        </div>
      );

    case "ai-rca":
      return (
        <div
          className={`${heightClass} w-full rounded-xl border border-violet-500/25 bg-[#090B1A] p-3.5 text-slate-200 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-violet-400">
              Sanitized RCA Pipeline Schematic
            </span>
            <Bot className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
          </div>
          <div className="space-y-2 my-auto">
            {[
              { step: "01", label: "Sanitized Log Signal Triage", tag: "Observability" },
              { step: "02", label: "AI-Assisted Code Investigation", tag: "Copilot / LLM" },
              { step: "03", label: "Isolated Fix Branch & PR Gate", tag: "Human Review" },
            ].map((row) => (
              <div
                key={row.step}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-violet-400">
                    {row.step}
                  </span>
                  <span className="text-[11px] font-medium text-slate-100">
                    {row.label}
                  </span>
                </div>
                <span className="font-mono text-[9px] text-slate-400">
                  {row.tag}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
            <GitBranch className="h-3 w-3 text-cyan-400" aria-hidden="true" />
            <span>Proposed changes isolated in separate review branch</span>
          </div>
        </div>
      );

    case "b2c-portal":
      return (
        <div
          className={`${heightClass} w-full rounded-xl border border-cyan-500/25 bg-[#07101E] p-3.5 text-slate-200 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
              AD B2C Self-Service Workflow
            </span>
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto text-center">
            {[
              { title: "Request", sub: "Static Web App" },
              { title: "SRE Gate", sub: "Approval Flow" },
              { title: "Provision", sub: "Azure Functions" },
            ].map((node) => (
              <div
                key={node.title}
                className="rounded-lg border border-slate-800 bg-slate-900/90 px-2 py-3"
              >
                <p className="text-[11px] font-semibold text-white">
                  {node.title}
                </p>
                <p className="mt-1 font-mono text-[9px] text-cyan-300">
                  {node.sub}
                </p>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 font-mono text-[10px] text-slate-400">
            Sanitized Architectural Representation • Azure AD B2C
          </div>
        </div>
      );

    case "secret-renewal":
      return (
        <div
          className={`${heightClass} w-full rounded-xl border border-blue-500/25 bg-[#070E1D] p-3.5 text-slate-200 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-blue-400">
              Credential Lifecycle Automation
            </span>
            <KeyRound className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
          </div>
          <div className="my-auto space-y-2">
            <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-[11px]">
              <span>1. Expiry Metadata Check</span>
              <span className="font-mono text-[10px] text-blue-300">Graph API</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-2 text-[11px]">
              <span>2. Automated Secret Rotation</span>
              <span className="font-mono text-[10px] text-emerald-400">AD B2C</span>
            </div>
          </div>
          <div className="font-mono text-[10px] text-slate-400">
            Zero manual credential exposure • Governed Azure workflow
          </div>
        </div>
      );

    case "infocom-editorial":
      return (
        <div
          className={`${heightClass} w-full rounded-xl border border-slate-700 bg-[#0A1120] p-4 text-slate-200 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
              Corporate WordPress Build
            </span>
            <Globe className="h-4 w-4 text-cyan-400" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-lg font-bold text-white">
              infocom.sg
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Responsive business website structured for clarity and straightforward editorial maintenance.
            </p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 font-mono text-[10px] text-slate-400">
            Live external website • Client branding omitted by policy
          </div>
        </div>
      );

    case "local-billing":
      return (
        <div
          className={`${heightClass} w-full rounded-xl border border-emerald-500/25 bg-[#071118] p-3.5 text-slate-200 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
              Shop Billing & Inventory Schematic
            </span>
            <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
          </div>
          <div className="my-auto rounded-lg border border-slate-800 bg-[#040911] p-2.5 font-mono text-[10px] space-y-1 text-slate-300">
            <div className="flex justify-between text-slate-400 border-b border-slate-800 pb-1">
              <span>ITEM</span>
              <span>QTY • STATUS</span>
            </div>
            <div className="flex justify-between">
              <span>Catalog Lookup</span>
              <span className="text-emerald-400">In Stock</span>
            </div>
            <div className="flex justify-between">
              <span>Invoice Generation</span>
              <span className="text-cyan-400">Ready</span>
            </div>
          </div>
          <div className="font-mono text-[10px] text-slate-400">
            Representative UI • Web & Console Modes
          </div>
        </div>
      );

    case "mindsense":
      return (
        <div
          className={`${heightClass} w-full rounded-xl border border-violet-500/30 bg-[#0B091B] p-3.5 text-slate-200 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-violet-400">
              MindSense • Academic AI System
            </span>
            <span className="rounded bg-violet-500/15 px-1.5 py-0.5 font-mono text-[9px] text-violet-300">
              Ollama + Python
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-auto">
            <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5">
              <p className="font-mono text-[9px] uppercase text-violet-300">
                User Module
              </p>
              <p className="mt-1 text-[11px] font-medium text-white">
                AI Chatbot & Sentiment Check-In
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-2.5">
              <p className="font-mono text-[9px] uppercase text-cyan-300">
                Psychiatrist Module
              </p>
              <p className="mt-1 text-[11px] font-medium text-white">
                Role-Gated Case Escalation
              </p>
            </div>
          </div>
          <div className="font-mono text-[10px] text-slate-400">
            React • Node/Express • MongoDB • Sentiment Analysis
          </div>
        </div>
      );

    case "hrms-mobile":
      return (
        <div
          className={`${heightClass} w-full rounded-xl border border-cyan-500/25 bg-[#07111D] p-3.5 text-slate-200 flex items-center justify-center gap-4 overflow-hidden`}
        >
          <div className="w-36 rounded-2xl border border-slate-700 bg-[#040812] p-2.5 shadow-lg">
            <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-slate-700" />
            <div className="flex items-center justify-between text-[9px] font-mono text-cyan-400 mb-2">
              <span>HRMS App</span>
              <Smartphone className="h-3 w-3" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              {["Attendance", "Leave Tracker", "Expenses", "Feedback"].map(
                (mod) => (
                  <div
                    key={mod}
                    className="flex items-center justify-between rounded bg-slate-900 px-2 py-1 text-[9px]"
                  >
                    <span>{mod}</span>
                    <CheckCircle2 className="h-2.5 w-2.5 text-cyan-400" aria-hidden="true" />
                  </div>
                )
              )}
            </div>
          </div>
          <div className="hidden sm:block max-w-[160px] space-y-1.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
              Flutter + Firebase
            </p>
            <p className="text-xs font-medium text-white">
              Cross-platform employee portal
            </p>
            <p className="text-[11px] text-slate-400">
              Firebase Auth, Firestore & REST sync
            </p>
          </div>
        </div>
      );

    case "payments-flow":
      return (
        <div
          className={`${heightClass} w-full rounded-xl border border-blue-500/25 bg-[#070D1B] p-3.5 text-slate-200 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-blue-400">
              Spring Boot + React Payments Flow
            </span>
            <Database className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            {[
              { label: "Auth & Profile", sub: "Spring MVC" },
              { label: "Transfer Flow", sub: "JPA / Hibernate" },
              { label: "Ledger History", sub: "MySQL ACID" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-800 bg-slate-900/90 p-2.5 text-center"
              >
                <p className="text-[11px] font-semibold text-white">
                  {item.label}
                </p>
                <p className="mt-1 font-mono text-[9px] text-blue-300">
                  {item.sub}
                </p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
            <Lock className="h-3 w-3 text-emerald-400" aria-hidden="true" />
            <span>Full-Stack Java & React Architecture</span>
          </div>
        </div>
      );

    case "rail-logistics":
      return (
        <div
          className={`${heightClass} w-full rounded-xl border border-violet-500/25 bg-[#0A0D1C] p-3.5 text-slate-200 flex flex-col justify-between overflow-hidden`}
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-violet-400">
              Tableau BI Layout Schematic
            </span>
            <span className="rounded bg-violet-500/15 px-1.5 py-0.5 font-mono text-[9px] text-violet-300">
              Internship BI
            </span>
          </div>
          <div className="my-auto flex items-end gap-2 h-24 px-2 pt-3 rounded-lg border border-slate-800 bg-slate-900/70">
            {[38, 62, 48, 82, 56, 70, 44].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-violet-600/80 to-cyan-400/80"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="font-mono text-[10px] text-slate-400">
            Illustrative Tableau layout • No proprietary figures shown
          </div>
        </div>
      );
  }
}

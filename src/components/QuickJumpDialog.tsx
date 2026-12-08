"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  FolderGit2,
  Layers,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { servicesData } from "@/data/services";
import { teamMembers } from "@/data/team";

interface QuickItem {
  id: string;
  label: string;
  sublabel: string;
  group: "Sections" | "Projects" | "Services" | "Team";
  href: string;
}

interface QuickJumpDialogProps {
  open: boolean;
  onClose: () => void;
}

export function QuickJumpDialog({ open, onClose }: QuickJumpDialogProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const items: QuickItem[] = useMemo(
    () => [
      { id: "sec-about", label: "About & Team Collective", sublabel: "Meet our 3 engineers", group: "Sections", href: "/#about" },
      { id: "sec-services", label: "Services & Solutions", sublabel: "9 engineering capabilities", group: "Sections", href: "/#services" },
      { id: "sec-projects", label: "Featured Projects", sublabel: "Case studies & filters", group: "Sections", href: "/#projects" },
      { id: "sec-stack", label: "Technology Ecosystem", sublabel: "Filterable by developer", group: "Sections", href: "/#stack" },
      { id: "sec-process", label: "Development Process", sublabel: "5-phase delivery timeline", group: "Sections", href: "/#process" },
      { id: "sec-contact", label: "Start a Project / Contact", sublabel: "Inquiry form, Call, WhatsApp & Email", group: "Sections", href: "/#contact" },
      ...projectsData.map((p) => ({
        id: `proj-${p.slug}`,
        label: p.title,
        sublabel: `${p.classification} • ${p.technologies.slice(0, 3).join(", ")}`,
        group: "Projects" as const,
        href: `/projects/${p.slug}`,
      })),
      ...servicesData.map((s) => ({
        id: `svc-${s.id}`,
        label: s.title,
        sublabel: s.shortDescription,
        group: "Services" as const,
        href: "/#services",
      })),
      ...teamMembers.map((m) => ({
        id: `team-${m.id}`,
        label: m.name,
        sublabel: `${m.currentExperience.role} at ${m.currentExperience.organization}`,
        group: "Team" as const,
        href: "/#about",
      })),
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.sublabel.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [items, query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const navigateTo = (href: string) => {
    onClose();
    router.push(href);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      navigateTo(filtered[activeIndex].href);
    }
  };

  const getGroupIcon = (group: QuickItem["group"]) => {
    switch (group) {
      case "Projects":
        return FolderGit2;
      case "Services":
        return Layers;
      case "Team":
        return Users;
      default:
        return Sparkles;
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Quick navigation search"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto mt-20 w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1222] p-0 text-slate-900 dark:text-slate-100 shadow-2xl"
    >
      <div onKeyDown={handleKeyDown} className="flex flex-col">
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a project, service, engineer, or section..."
            aria-label="Search portfolio"
            className="w-full bg-transparent text-sm text-slate-950 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
              No matching sections, services, or projects found.
            </p>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item, idx) => {
                const Icon = getGroupIcon(item.group);
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.href)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isSelected
                          ? "bg-blue-600/12 text-blue-700 dark:text-cyan-300"
                          : "hover:bg-slate-100 dark:hover:bg-slate-800/60"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className="h-4 w-4 shrink-0 opacity-75" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-slate-950 dark:text-white">
                            {item.label}
                          </p>
                          <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {item.sublabel}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 shrink-0 font-mono text-[10px] uppercase text-slate-400">
                        {item.group}
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 px-4 py-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <span>↑↓ Navigate • Enter Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </dialog>
  );
}

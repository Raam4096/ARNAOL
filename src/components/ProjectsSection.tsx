"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Eye,
  Filter,
  Info,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import {
  projectFilterCategories,
  projectsData,
  type ProjectItem,
} from "@/data/projects";
import { teamMembers, type MemberId } from "@/data/team";
import { filterProjects } from "@/lib/portfolioFilters";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedMember, setSelectedMember] = useState<MemberId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredProjects = useMemo(
    () =>
      filterProjects(projectsData, {
        category: selectedCategory,
        member: selectedMember,
        query: searchQuery,
      }),
    [selectedCategory, selectedMember, searchQuery]
  );

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedMember !== "all" ||
    searchQuery.trim().length > 0;

  const resetFilters = () => {
    setSelectedCategory("All");
    setSelectedMember("all");
    setSearchQuery("");
  };

  const getMember = (id: string) => teamMembers.find((m) => m.id === id);

  const openModal = (project: ProjectItem) => {
    setModalProject(project);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setModalProject(null);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        closeModal();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
              Featured Projects & Case Studies
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Selected Engineering & Product Work
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Filter by domain, engineer, or technology—and inspect any case study via Quick View or its dedicated page.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Showing {filteredProjects.length} of {projectsData.length} Projects
          </span>
        </div>

        {/* Search + Developer Filter Bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <search className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or tech (e.g., Flutter, .NET, AI)..."
              aria-label="Search projects by title or technology"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1222] pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-blue-500"
            />
          </search>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
              Contributor:
            </span>
            <button
              type="button"
              onClick={() => setSelectedMember("all")}
              aria-pressed={selectedMember === "all"}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedMember === "all"
                  ? "border-slate-900 dark:border-white bg-slate-900 dark:bg-white text-white dark:text-slate-950"
                  : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
              }`}
            >
              All
            </button>
            {teamMembers.map((member) => {
              const active = selectedMember === member.id;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => setSelectedMember(member.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-slate-900 dark:border-white bg-slate-900 dark:bg-white text-white dark:text-slate-950"
                      : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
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
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-blue-500/40"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Category Filters */}
        <div
          role="region"
          aria-label="Filter projects by category"
          className="mt-4 flex flex-wrap items-center gap-2"
        >
          <span className="inline-flex items-center gap-1.5 mr-1 font-mono text-xs text-slate-500 dark:text-slate-400">
            <Filter className="h-3.5 w-3.5" aria-hidden="true" />
            Category:
          </span>
          {projectFilterCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? "border-blue-500 bg-blue-600 text-white shadow-sm shadow-blue-600/25"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 text-slate-700 dark:text-slate-300 hover:border-blue-500/40"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid or Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#0B1120] p-10 text-center">
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              No projects match those combined filters
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Try clearing the search query or switching back to All Categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset All Filters</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.28, delay: idx * 0.02 }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1222] p-5 shadow-sm hover:-translate-y-0.5 hover:border-blue-500/45 hover:shadow-xl transition-all"
              >
                <div>
                  <div className="overflow-hidden rounded-xl">
                    <ProjectVisual kind={project.visualKind} compact />
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-700 dark:text-cyan-300">
                      {project.classification}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-slate-950 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.tagline}
                  </p>

                  {/* Tech badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => setSearchQuery(tech)}
                        title={`Filter projects using ${tech}`}
                        className="rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:text-slate-300 hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                      >
                        {tech}
                      </button>
                    ))}
                  </div>

                  {/* Contributor attribution */}
                  <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
                      Contributors:
                    </span>
                    {project.contributors.map((memberId) => {
                      const member = getMember(memberId);
                      if (!member) return null;
                      return (
                        <button
                          key={memberId}
                          type="button"
                          onClick={() => setSelectedMember(member.id)}
                          className="inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: member.accentColor }}
                          />
                          {member.name.split(" ")[0]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-900 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-600 dark:hover:bg-blue-600 transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500/40"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Quick View</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {project.links.slice(0, 2).map((lnk) => (
                      <a
                        key={lnk.url}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.shortTitle} — ${lnk.label}`}
                        title={lnk.label}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-blue-500/50 hover:text-blue-500"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Native Accessible Case-Study Quick-View Dialog */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-modal-title"
        onClose={() => setModalProject(null)}
        className="m-auto w-[calc(100%-2rem)] max-w-3xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1222] p-0 text-slate-900 dark:text-slate-100 shadow-2xl"
      >
        {modalProject ? (
          <div className="max-h-[85dvh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <span className="inline-flex rounded-md border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-700 dark:text-cyan-300">
                  {modalProject.classification}
                </span>
                <h1
                  id="project-modal-title"
                  className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white"
                >
                  {modalProject.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={closeModal}
                autoFocus
                aria-label="Close project preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-500/40"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <ProjectVisual kind={modalProject.visualKind} />
              <p className="mt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {modalProject.visualCaption}
              </p>
            </div>

            {modalProject.authenticityNote ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>{modalProject.authenticityNote}</p>
              </div>
            ) : null}

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Overview & Problem
                </h2>
                <p className="mt-1">{modalProject.overview}</p>
                <p className="mt-2">{modalProject.problemStatement}</p>
              </div>

              <div>
                <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Solution & Contribution
                </h2>
                <p className="mt-1">{modalProject.solution}</p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {modalProject.contributionSummary}
                </p>
              </div>

              <div>
                <h2 className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Features
                </h2>
                <ul className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
                  {modalProject.features.map((feat) => (
                    <li key={feat} className="text-xs">
                      • {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {modalProject.links.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/50"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lnk.label}</span>
                  </a>
                ))}
              </div>
              <Link
                href={`/projects/${modalProject.slug}`}
                onClick={closeModal}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
              >
                <span>Open Full Case Study Page</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}

import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Layers,
  Users,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { teamMembers } from "@/data/team";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ProjectVisual } from "@/components/ProjectVisual";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectsData[currentIndex];

  if (!project) {
    notFound();
  }

  const prevProject =
    currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projectsData.length - 1
      ? projectsData[currentIndex + 1]
      : null;

  const contributors = project.contributors
    .map((id) => teamMembers.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Projects</span>
          </Link>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-blue-700 dark:text-cyan-300">
                {project.classification}
              </span>
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-2.5 py-1 text-xs text-slate-700 dark:text-slate-300"
                >
                  {cat}
                </span>
              ))}
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {project.tagline}
            </p>

            {project.links.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-600/20 hover:brightness-110 transition-all"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>{lnk.label}</span>
                  </a>
                ))}
              </div>
            ) : null}
          </header>

          {/* Visual Schematic */}
          <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1222] p-4 sm:p-6">
            <ProjectVisual kind={project.visualKind} />
            <p className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-400">
              {project.visualCaption}
            </p>
          </div>

          {project.authenticityNote ? (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-900 dark:text-amber-200">
              <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>{project.authenticityNote}</p>
            </div>
          ) : null}

          {/* Case Study Grid */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-8">
              <section className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6">
                <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Project Overview
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.overview}
                </p>
              </section>

              <section className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-rose-600 dark:text-rose-400">
                    Problem Statement
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6">
                  <h2 className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Implemented Solution
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.solution}
                  </p>
                </div>
              </section>

              <section className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6">
                <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Key Capabilities & Features
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Users className="h-4 w-4 text-blue-500" aria-hidden="true" />
                  <span>Individual Contribution</span>
                </div>
                <div className="mt-4 space-y-3">
                  {contributors.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center gap-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-[#070C18] p-3"
                    >
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold text-white"
                        style={{ backgroundColor: member.accentColor }}
                      >
                        {member.initials}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-950 dark:text-white">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {member.shortRole}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.contributionSummary}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Layers className="h-4 w-4 text-violet-500" aria-hidden="true" />
                  <span>Technologies Used</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-600/10 via-violet-600/10 to-cyan-500/10 p-6">
                <h2 className="font-display text-base font-bold text-slate-950 dark:text-white">
                  Planning Something Similar?
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Tell us about your operational challenge and we will outline an architecture tailored to your needs.
                </p>
                <Link
                  href="/#contact"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Prev / Next Project Navigation */}
          <nav
            aria-label="Case study pagination"
            className="mt-14 pt-8 border-t border-slate-200 dark:border-slate-800 grid gap-4 sm:grid-cols-2"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-4 hover:border-blue-500/40 transition-colors"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  Previous Case Study
                </span>
                <p className="mt-1 font-display text-sm font-bold text-slate-950 dark:text-white">
                  {prevProject.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-4 text-right hover:border-blue-500/40 transition-colors"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
                  Next Case Study
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
                <p className="mt-1 font-display text-sm font-bold text-slate-950 dark:text-white">
                  {nextProject.title}
                </p>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

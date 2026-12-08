import React from "react";
import Link from "next/link";
import { brandConfig } from "@/config/brand";
import {
  buildMailtoUrl,
  buildPhoneUrl,
  contactConfig,
} from "@/config/contact";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/70 dark:bg-[#050811]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo showTagline size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {brandConfig.positioning}
            </p>
            <p className="mt-3 font-mono text-[11px] text-slate-500 dark:text-slate-500">
              {contactConfig.locationLabel}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
              <a href={buildMailtoUrl()} className="hover:text-blue-500 break-all">
                {contactConfig.email}
              </a>
              <a href={buildPhoneUrl()} className="hover:text-blue-500">
                {contactConfig.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <Link href="/#about" className="hover:text-blue-500">
                  Team & Collective
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-blue-500">
                  Services & Solutions
                </Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-blue-500">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link href="/#stack" className="hover:text-blue-500">
                  Technology Ecosystem
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-blue-500">
                  Development Process
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-blue-500">
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
              Studio Identity & Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {contactConfig.socialLinks.map((lnk) => (
                <li key={lnk.href}>
                  <a
                    href={lnk.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-500"
                  >
                    {lnk.label}
                  </a>
                </li>
              ))}
            </ul>
            <details className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 p-3 text-xs">
              <summary className="cursor-pointer font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                Brand Config & Name Candidates
              </summary>
              <ul className="mt-2 space-y-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                {brandConfig.suggestedNames.map((cand) => (
                  <li key={cand.name}>
                    <strong className="text-slate-900 dark:text-slate-200">
                      {cand.name}:
                    </strong>{" "}
                    {cand.rationale}
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © 2026 {brandConfig.name}. Collaborative three-developer engineering studio.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider">
            {brandConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}

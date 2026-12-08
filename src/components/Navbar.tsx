"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useTheme } from "./ThemeProvider";
import { brandConfig } from "@/config/brand";
import { QuickJumpDialog } from "./QuickJumpDialog";

const navItems = [
  { id: "about", label: "Team" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Tech Stack" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickJumpOpen, setQuickJumpOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setQuickJumpOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    const sectionIds = ["hero", ...navItems.map((n) => n.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialog.open) {
      dialog.close();
    }
    setDrawerOpen(false);
  };

  const getHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? "border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#060913]/85 backdrop-blur-md shadow-sm shadow-slate-950/5"
            : "border-b border-transparent bg-white/60 dark:bg-[#060913]/60 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label={`${brandConfig.name} home`}
            className="rounded-lg py-1"
          >
            <BrandLogo size="sm" />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-slate-200/80 dark:border-slate-800/80 bg-slate-100/80 dark:bg-slate-900/70 px-2 py-1"
          >
            {navItems.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={getHref(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-cyan-300 shadow-xs"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuickJumpOpen(true)}
              aria-label="Open quick jump search (Ctrl+K)"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 px-3 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-blue-500/40 transition-colors"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">Quick Jump</span>
              <kbd className="hidden sm:inline rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
              }
              title={
                theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
              )}
            </button>

            <Link
              href={getHref("contact")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-600/20 hover:brightness-110 transition-all"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-dialog"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-200"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scroll progress indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
        />
      </header>

      <QuickJumpDialog
        open={quickJumpOpen}
        onClose={() => setQuickJumpOpen(false)}
      />

      <dialog
        id="mobile-nav-dialog"
        ref={dialogRef}
        aria-label="Mobile Navigation"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDrawer();
          }
        }}
        className="m-0 ml-auto h-dvh max-h-dvh w-full max-w-xs border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-[#090E1C] p-6 text-slate-900 dark:text-slate-100 shadow-2xl"
      >
        <div className="flex h-full flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile menu" className="mt-6 flex flex-col gap-1.5">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={getHref(item.id)}
                  onClick={closeDrawer}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </Link>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <Link
              href={getHref("contact")}
              onClick={closeDrawer}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-4 py-3 text-sm font-semibold text-white"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="text-center font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:text-slate-400">
              {brandConfig.tagline}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}

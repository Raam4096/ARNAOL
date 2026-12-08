"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { LinkedInIcon } from "./BrandIcons";
import {
  budgetRanges,
  buildMailtoUrl,
  buildPhoneUrl,
  buildWhatsAppUrl,
  contactConfig,
  projectTypes,
  timelineOptions,
  type ProjectTypeOption,
} from "@/config/contact";

interface ContactSectionProps {
  selectedProjectType: ProjectTypeOption;
  onProjectTypeChange: (value: ProjectTypeOption) => void;
}

import {
  hasContactErrors,
  validateContactInquiry,
  type ContactFieldErrors,
} from "@/lib/validation";

interface SubmitFeedback {
  status: "idle" | "submitting" | "sent" | "unconfigured" | "error";
  message: string;
}

const quickStarters: {
  label: string;
  type: ProjectTypeOption;
  tech: string;
  template: string;
}[] = [
  {
    label: "Web App / ERP MVP",
    type: "Web Application",
    tech: "Next.js, .NET 8 / Spring Boot, PostgreSQL",
    template:
      "We need a custom web application to centralize our core business workflows, user roles, and reporting.",
  },
  {
    label: "AI & Workflow Automation",
    type: "Workflow Automation",
    tech: "n8n, Apache Airflow, LLM APIs",
    template:
      "We want to automate repetitive operational tasks and connect our APIs/logs using intelligent workflow pipelines.",
  },
  {
    label: "Flutter Mobile App",
    type: "Mobile Application",
    tech: "Flutter, Firebase, REST APIs",
    template:
      "We are looking to build a cross-platform Android & iOS mobile app with authentication and backend integration.",
  },
  {
    label: "BI & Analytics Dashboard",
    type: "Data Analytics",
    tech: "Tableau, Python, SQL",
    template:
      "We want to clean our operational data and visualize key metrics through interactive dashboards.",
  },
];

export function ContactSection({
  selectedProjectType,
  onProjectTypeChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [budget, setBudget] = useState<string>(budgetRanges[0]);
  const [timeline, setTimeline] = useState<string>(timelineOptions[0]);
  const [description, setDescription] = useState("");

  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [feedback, setFeedback] = useState<SubmitFeedback>({
    status: "idle",
    message: "",
  });

  const copyValue = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard denial
    }
  };

  const applyStarter = (starter: (typeof quickStarters)[number]) => {
    onProjectTypeChange(starter.type);
    setTechnologies(starter.tech);
    setDescription(starter.template);
    setErrors((prev) => ({ ...prev, description: undefined }));
  };

  const validate = (): ContactFieldErrors =>
    validateContactInquiry({ name, email, description });

  const handleBlur = (field: keyof ContactFieldErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate());
  };

  const currentDraft = {
    name: name.trim(),
    company: company.trim(),
    email: email.trim(),
    phone: phone.trim(),
    projectType: selectedProjectType,
    technologies: technologies.trim(),
    budget,
    timeline,
    description: description.trim(),
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ name: true, email: true, description: true });
    const validationErrors = validate();
    setErrors(validationErrors);

    if (hasContactErrors(validationErrors)) {
      const firstId = validationErrors.name
        ? "contact-name"
        : validationErrors.email
        ? "contact-email"
        : "contact-description";
      document.getElementById(firstId)?.focus();
      return;
    }

    const externalEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

    if (isStaticExport && !externalEndpoint) {
      setFeedback({
        status: "unconfigured",
        message:
          "This static GitHub Pages deployment has no external webhook endpoint configured yet (set NEXT_PUBLIC_CONTACT_ENDPOINT in GitHub Actions variables for background delivery). Use WhatsApp (Prefilled) or Open Email Draft below—your entered details are ready.",
      });
      return;
    }

    setFeedback({ status: "submitting", message: "Submitting inquiry..." });

    try {
      const targetUrl = externalEndpoint || "/api/contact";
      const res = await fetch(targetUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentDraft),
      });
      const payload = (await res.json()) as {
        delivered?: boolean;
        configured?: boolean;
        message?: string;
      };

      if (res.ok && payload.delivered) {
        setFeedback({
          status: "sent",
          message:
            payload.message ||
            "Your inquiry has been delivered to our team. We will respond shortly.",
        });
        return;
      }

      if (res.status === 501 || payload.configured === false) {
        setFeedback({
          status: "unconfigured",
          message:
            payload.message ||
            "Background WhatsApp/email delivery is not configured on the server yet. Your inquiry details are ready below—use WhatsApp (Prefilled) or Open Email Draft to send directly.",
        });
        return;
      }

      setFeedback({
        status: "error",
        message:
          payload.message ||
          "Could not submit via the API endpoint. You can send your inquiry directly via Email Draft or WhatsApp below.",
      });
    } catch {
      setFeedback({
        status: "error",
        message:
          "Network error while reaching the inquiry endpoint. Please use Email Draft or WhatsApp below.",
      });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
              Start a Project
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Have an Idea? Let&apos;s Build It Together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Share your business goals, technical preferences, or automation challenge. You will speak directly with the engineers who design and build your solution.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email Card */}
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Email Inquiry
                      </p>
                      <p className="text-sm font-semibold text-slate-950 dark:text-white break-all">
                        {contactConfig.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(contactConfig.email, "email")}
                    aria-label="Copy email address"
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-blue-500/40"
                  >
                    {copiedField === "email" ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={buildMailtoUrl(currentDraft)}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/50 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Formatted Email Draft</span>
                </a>
              </div>

              {/* Call & WhatsApp Card */}
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Call & WhatsApp Direct
                      </p>
                      <p className="text-sm font-semibold text-slate-950 dark:text-white">
                        {contactConfig.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(contactConfig.phoneDisplay, "phone")}
                    aria-label="Copy phone number"
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-blue-500/40"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={buildPhoneUrl()}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500/50 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(currentDraft)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp (Prefilled)</span>
                    <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Verified Team Links */}
              <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  Verified Developer Profiles
                </p>
                <div className="space-y-2">
                  {contactConfig.socialLinks.map((lnk) => (
                    <a
                      key={lnk.href}
                      href={lnk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50 dark:bg-[#070C18] px-3.5 py-2.5 text-xs font-medium text-slate-800 dark:text-slate-200 hover:border-blue-500/40 transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <LinkedInIcon className="h-4 w-4" />
                        {lnk.label}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Project Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="inquiry-form-heading"
              className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#0B1222] p-6 sm:p-8 shadow-xl"
            >
              <h3
                id="inquiry-form-heading"
                className="font-display text-xl font-bold text-slate-950 dark:text-white"
              >
                Project Inquiry Brief
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Fields marked with <span aria-hidden="true">*</span> are required. Or pick a quick starter below:
              </p>

              {/* Quick-Fill Project Starters */}
              <div className="mt-4 flex flex-wrap gap-2">
                {quickStarters.map((starter) => (
                  <button
                    key={starter.label}
                    type="button"
                    onClick={() => applyStarter(starter)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/25 bg-blue-500/8 px-3 py-1 text-[11px] font-medium text-blue-700 dark:text-cyan-300 hover:bg-blue-500/15 transition-colors"
                  >
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>{starter.label}</span>
                  </button>
                ))}
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Your Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    onBlur={() => handleBlur("name")}
                    aria-invalid={touched.name && Boolean(errors.name) ? "true" : "false"}
                    aria-describedby={
                      touched.name && errors.name ? "contact-name-error" : undefined
                    }
                    placeholder="Alex Morgan"
                    className="studio-input mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] px-3.5 py-3 text-base sm:text-sm text-slate-950 dark:text-white"
                  />
                  {touched.name && errors.name ? (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 flex items-center gap-1 text-xs text-rose-500"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  ) : null}
                </div>

                {/* Company */}
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Company Name (Optional)
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Ventures"
                    className="studio-input mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] px-3.5 py-3 text-base sm:text-sm text-slate-950 dark:text-white"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={touched.email && Boolean(errors.email) ? "true" : "false"}
                    aria-describedby={
                      touched.email && errors.email ? "contact-email-error" : undefined
                    }
                    placeholder="you@company.com"
                    className="studio-input mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] px-3.5 py-3 text-base sm:text-sm text-slate-950 dark:text-white"
                  />
                  {touched.email && errors.email ? (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 flex items-center gap-1 text-xs text-rose-500"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  ) : null}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="studio-input mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] px-3.5 py-3 text-base sm:text-sm text-slate-950 dark:text-white"
                  />
                </div>

                {/* Project Type */}
                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={selectedProjectType}
                    onChange={(e) =>
                      onProjectTypeChange(e.target.value as ProjectTypeOption)
                    }
                    className="studio-input mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] px-3.5 py-3 text-base sm:text-sm text-slate-950 dark:text-white"
                  >
                    {projectTypes.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Technologies */}
                <div>
                  <label
                    htmlFor="contact-tech"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Preferred Technologies (Optional)
                  </label>
                  <input
                    id="contact-tech"
                    name="technologies"
                    type="text"
                    value={technologies}
                    onChange={(e) => setTechnologies(e.target.value)}
                    placeholder="e.g., Next.js, .NET 8, Flutter, n8n"
                    className="studio-input mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] px-3.5 py-3 text-base sm:text-sm text-slate-950 dark:text-white"
                  />
                </div>

                {/* Budget Range */}
                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Budget Scope (Optional)
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="studio-input mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] px-3.5 py-3 text-base sm:text-sm text-slate-950 dark:text-white"
                  >
                    {budgetRanges.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Expected Timeline */}
                <div>
                  <label
                    htmlFor="contact-timeline"
                    className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Expected Timeline (Optional)
                  </label>
                  <select
                    id="contact-timeline"
                    name="timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="studio-input mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] px-3.5 py-3 text-base sm:text-sm text-slate-950 dark:text-white"
                  >
                    {timelineOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project Description */}
              <div className="mt-5">
                <label
                  htmlFor="contact-description"
                  className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  Project Description <span aria-hidden="true">*</span>
                </label>
                <span
                  id="contact-description-hint"
                  className="mt-0.5 block text-[11px] text-slate-500 dark:text-slate-400"
                >
                  Briefly describe the problem you want to solve, key features, or workflow to automate.
                </span>
                <textarea
                  id="contact-description"
                  name="description"
                  required
                  minLength={15}
                  rows={4}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errors.description) {
                      setErrors((prev) => ({ ...prev, description: undefined }));
                    }
                  }}
                  onBlur={() => handleBlur("description")}
                  aria-invalid={
                    touched.description && Boolean(errors.description)
                      ? "true"
                      : "false"
                  }
                  aria-describedby={
                    touched.description && errors.description
                      ? "contact-description-hint contact-description-error"
                      : "contact-description-hint"
                  }
                  placeholder="We need an internal portal or automation workflow to..."
                  className="studio-input mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#070B16] px-3.5 py-3 text-base sm:text-sm text-slate-950 dark:text-white"
                />
                {touched.description && errors.description ? (
                  <p
                    id="contact-description-error"
                    className="mt-1.5 flex items-center gap-1 text-xs text-rose-500"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.description}</span>
                  </p>
                ) : null}
              </div>

              {/* Status Feedback Live Region */}
              <div aria-live="polite" className="mt-5">
                {feedback.status === "sent" ? (
                  <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>{feedback.message}</p>
                  </div>
                ) : null}

                {feedback.status === "unconfigured" || feedback.status === "error" ? (
                  <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs text-amber-900 dark:text-amber-200 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <p className="leading-relaxed">{feedback.message}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 pl-6">
                      <a
                        href={buildMailtoUrl(currentDraft)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-white px-3 py-1.5 text-xs font-semibold text-white dark:text-slate-950"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Open Email Draft</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(currentDraft)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={feedback.status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:brightness-110 active:scale-[0.99] disabled:opacity-60 transition-all"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {feedback.status === "submitting"
                      ? "Sending Inquiry..."
                      : "Send Project Inquiry"}
                  </span>
                </button>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {contactConfig.availabilityNote}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

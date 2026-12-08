import { brandConfig } from "./brand";

export const projectTypes = [
  "Website Development",
  "Web Application",
  "Mobile Application",
  "AI Agent",
  "Workflow Automation",
  "Cloud Solution",
  "Data Analytics",
  "Custom Software",
  "Other",
] as const;

export type ProjectTypeOption = (typeof projectTypes)[number];

export const budgetRanges = [
  "To be discussed",
  "Small Scope / MVP",
  "Mid-Size Application",
  "Multi-Phase / Enterprise",
] as const;

export const timelineOptions = [
  "Flexible",
  "2 – 4 Weeks",
  "1 – 2 Months",
  "3+ Months",
] as const;

/**
 * Centralized contact configuration.
 * Override defaults via NEXT_PUBLIC_CONTACT_EMAIL, NEXT_PUBLIC_WHATSAPP_NUMBER,
 * NEXT_PUBLIC_PHONE_NUMBER, etc. in .env.local / Vercel Environment Variables.
 */
export const contactConfig = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "janakirampedireddi@gmail.com",
  isEmailPlaceholder: false,
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918008397100",
  isWhatsAppPlaceholder: false,
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "+91 80083 97100",
  phoneNumber: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+918008397100",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+91 80083 97100",
  locationLabel: "India • Remote Worldwide",
  availabilityNote:
    "Available for selective freelance, MVP, automation, and full-stack engineering engagements.",
  socialLinks: [
    {
      label: "Janaki Ram Pedireddi — LinkedIn",
      href: "https://www.linkedin.com/in/janaki-ram-pedireddi/",
      platform: "linkedin" as const,
    },
    {
      label: "Anusha Mudunuru — LinkedIn",
      href: "https://www.linkedin.com/in/mudunuru-anusha",
      platform: "linkedin" as const,
    },
    {
      label: "Lokesh Yegireddy — LinkedIn",
      href: "https://www.linkedin.com/in/lokesh-yegireddy-100720278/",
      platform: "linkedin" as const,
    },
  ],
};

export interface InquiryDraftInput {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  technologies?: string;
  budget?: string;
  timeline?: string;
  description?: string;
}

export function buildWhatsAppUrl(draft?: InquiryDraftInput): string {
  const digits = contactConfig.whatsappNumber.replace(/[^\d]/g, "");
  const lines = [
    `Hello ${brandConfig.name} team,`,
    "I would like to discuss a software project.",
  ];
  if (draft?.name) lines.push(`Name: ${draft.name}`);
  if (draft?.company) lines.push(`Company: ${draft.company}`);
  if (draft?.projectType) lines.push(`Project Type: ${draft.projectType}`);
  if (draft?.technologies) lines.push(`Preferred Stack: ${draft.technologies}`);
  if (draft?.timeline) lines.push(`Timeline: ${draft.timeline}`);
  if (draft?.description) lines.push(`Details: ${draft.description}`);

  const text = encodeURIComponent(lines.join("\n"));
  if (!digits) {
    return `https://wa.me/?text=${text}`;
  }
  return `https://wa.me/${digits}?text=${text}`;
}

export function buildPhoneUrl(): string {
  return `tel:${contactConfig.phoneNumber}`;
}

export function buildMailtoUrl(draft?: InquiryDraftInput): string {
  const subject = encodeURIComponent(
    `[${brandConfig.name}] Project Inquiry${draft?.projectType ? ` — ${draft.projectType}` : ""}`
  );
  const bodyLines = [
    `Hello ${brandConfig.name} Team,`,
    "",
    "I am reaching out regarding a potential project:",
    "",
    `Name: ${draft?.name || "[Your Name]"}`,
    `Company: ${draft?.company || "[Optional]"}`,
    `Email: ${draft?.email || "[Your Email]"}`,
    `Phone: ${draft?.phone || "[Optional]"}`,
    `Project Type: ${draft?.projectType || "[Select Type]"}`,
    `Preferred Technologies: ${draft?.technologies || "[Optional]"}`,
    `Budget Scope: ${draft?.budget || "[Optional]"}`,
    `Expected Timeline: ${draft?.timeline || "[Optional]"}`,
    "",
    "Project Description:",
    draft?.description || "[Describe your goals, workflow, or application idea]",
  ];
  const body = encodeURIComponent(bodyLines.join("\n"));
  return `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
}

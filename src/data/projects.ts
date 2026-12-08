import type { MemberId } from "./team";

export const projectFilterCategories = [
  "All",
  "Web Applications",
  "Mobile Applications",
  "AI & Machine Learning",
  "Automation",
  "Cloud Solutions",
  "Business Applications",
  "Websites",
  "Data Analytics",
] as const;

export type ProjectCategory = Exclude<(typeof projectFilterCategories)[number], "All">;

export type ProjectClassification =
  | "Enterprise / Professional Experience"
  | "Personal / Open Demo"
  | "Academic Project"
  | "Client Website"
  | "Internship Experience"
  | "Full-Stack Practice / Collaborative Build"
  | "Custom Business Solutions";

export type ProjectVisualKind =
  | "ierp-demo"
  | "ai-rca"
  | "b2c-portal"
  | "secret-renewal"
  | "infocom-editorial"
  | "local-billing"
  | "mindsense"
  | "hrms-mobile"
  | "payments-flow"
  | "rail-logistics";

export interface ProjectLink {
  label: string;
  url: string;
  kind: "live" | "demo";
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  categories: ProjectCategory[];
  classification: ProjectClassification;
  contributors: MemberId[];
  contributionSummary: string;
  overview: string;
  problemStatement: string;
  solution: string;
  features: string[];
  technologies: string[];
  visualKind: ProjectVisualKind;
  visualCaption: string;
  authenticityNote?: string;
  links: ProjectLink[];
}

export const projectsData: ProjectItem[] = [
  {
    slug: "i-erp-saas",
    title: "I-ERP — Enterprise Resource Planning SaaS",
    shortTitle: "I-ERP SaaS",
    tagline:
      "Modular business operations & ERP SaaS platform centralizing products, inventory, and billing.",
    categories: ["Web Applications", "Business Applications"],
    classification: "Personal / Open Demo",
    contributors: ["janaki-ram", "lokesh"],
    contributionSummary:
      "Janaki Ram led the .NET 8 / ASP.NET Core backend architecture, PostgreSQL data modeling, and core React modules; Lokesh contributed frontend workspace views and responsive UI components.",
    overview:
      "I-ERP is a modular Enterprise Resource Planning SaaS concept engineered to unify core small-to-mid-size business workflows—product cataloging, stock tracking, billing, and operational visibility—into a single structured web platform.",
    problemStatement:
      "Growing businesses often manage inventory in spreadsheets, billing in standalone tools, and product catalogs across disconnected files, causing stock discrepancies and slow invoicing.",
    solution:
      "Designed a decoupled architecture pairing an ASP.NET Core (.NET 8) REST API and PostgreSQL schema with a responsive React.js client interface organized around modular operational domains.",
    features: [
      "Product catalog management with structured SKU tracking",
      "Real-time inventory state updates tied to transactions",
      "Billing and invoice generation workflows",
      "Modular SaaS architecture ready for multi-module expansion",
      "RESTful API separation between React frontend and .NET 8 backend",
    ],
    technologies: [
      ".NET 8",
      "ASP.NET Core",
      "React.js",
      "PostgreSQL",
      "REST APIs",
    ],
    visualKind: "ierp-demo",
    visualCaption:
      "Architectural preview of the I-ERP modular operations workspace (recreated UI schematic).",
    authenticityNote:
      "Note: The deployed URL hosts a public demonstration UI intended to illustrate the concept and interface flow—it does not represent the complete production SaaS build. Administrator credentials are intentionally omitted.",
    links: [
      {
        label: "Live Demonstration UI",
        url: "https://i-erp-app.vercel.app/",
        kind: "demo",
      },
    ],
  },
  {
    slug: "ai-root-cause-analysis-agent",
    title: "AI-Powered Root Cause Analysis Agent",
    shortTitle: "AI RCA Agent",
    tagline:
      "Sanitized AI-assisted production troubleshooting workflow connecting log triage to proposed fix branches.",
    categories: ["AI & Machine Learning", "Automation", "Cloud Solutions"],
    classification: "Enterprise / Professional Experience",
    contributors: ["janaki-ram"],
    contributionSummary:
      "Designed and implemented by Janaki Ram Pedireddi as part of enterprise reliability and automation engineering workflows.",
    overview:
      "An AI-assisted production troubleshooting workflow that helps engineering teams parse application telemetry, surface likely root causes faster, and prepare structured investigation issues and candidate fix branches for human review.",
    problemStatement:
      "Investigating production incidents across distributed logs and services consumes significant engineering time before a developer can even isolate the failing module and prepare a patch.",
    solution:
      "Built an automated triage pipeline that inspects sanitized failure signals, structures diagnostic context, triggers AI-assisted code investigation via GitHub Copilot workflows, and opens isolated candidate fix branches for engineer review.",
    features: [
      "Automated log signal ingestion and anomaly grouping",
      "Structured root cause analysis summary generation",
      "Automated issue creation with diagnostic context",
      "GitHub Copilot-assisted code investigation workflow",
      "Isolated proposed-fix branch creation gated by human code review",
      "Integration hooks into standard CI/CD deployment pipelines",
    ],
    technologies: [
      "AI Agents",
      "LLM Integrations",
      "GitHub Copilot Workflows",
      "Log Observability",
      "Automation Pipelines",
      "CI/CD",
    ],
    visualKind: "ai-rca",
    visualCaption:
      "Sanitized workflow schematic illustrating log triage, AI investigation, and review-gated branch creation.",
    authenticityNote:
      "Sanitized Technical Case Study: Internal company logs, proprietary source code, internal architecture diagrams, and environment identifiers are strictly omitted.",
    links: [],
  },
  {
    slug: "b2c-app-registration-portal",
    title: "B2C App Registration Self-Service Portal",
    shortTitle: "B2C Self-Service Portal",
    tagline:
      "Streamlined self-service portal for Azure AD B2C application onboarding and SRE approval workflows.",
    categories: ["Web Applications", "Cloud Solutions", "Automation"],
    classification: "Enterprise / Professional Experience",
    contributors: ["janaki-ram"],
    contributionSummary:
      "Built by Janaki Ram Pedireddi using React.js, .NET, Azure Function Apps, Azure Static Web Apps, and Azure AD B2C.",
    overview:
      "An internal self-service web portal allowing engineering teams to submit standardized Azure AD B2C application registration requests that route cleanly through SRE review and automated provisioning.",
    problemStatement:
      "Manual ticket-based app registration requests often lacked required configuration fields, creating back-and-forth delays between application developers and Site Reliability Engineering teams.",
    solution:
      "Created a guided React.js frontend hosted on Azure Static Web Apps backed by .NET and Azure Function Apps to validate requests, manage multi-stage SRE approvals, and standardize AD B2C onboarding.",
    features: [
      "Guided self-service application registration request forms",
      "Structured validation before requests reach SRE reviewers",
      "Role-gated SRE review and approval workflow",
      "Serverless execution via Azure Function Apps",
      "Reduced manual provisioning overhead and inconsistent setups",
    ],
    technologies: [
      ".NET",
      "React.js",
      "Azure Function Apps",
      "Azure Static Web Apps",
      "Azure AD B2C",
    ],
    visualKind: "b2c-portal",
    visualCaption:
      "Recreated sanitized workflow illustration of self-service submission and SRE approval gates.",
    authenticityNote:
      "Sanitized Case Study: Displayed with recreated structural illustrations; no internal tenant IDs, secrets, or proprietary screenshots are shown.",
    links: [],
  },
  {
    slug: "client-secret-renewal-automation",
    title: "Client Secret Renewal Automation",
    shortTitle: "Secret Renewal Automation",
    tagline:
      "Automated Azure AD B2C credential lifecycle workflow powered by Microsoft Graph API.",
    categories: ["Automation", "Cloud Solutions"],
    classification: "Enterprise / Professional Experience",
    contributors: ["janaki-ram"],
    contributionSummary:
      "Engineered by Janaki Ram Pedireddi using Azure automation tooling, Microsoft Graph API, and Azure AD B2C.",
    overview:
      "A cloud automation workflow designed to monitor expiring Azure AD B2C client secrets and automate credential rotation through Microsoft Graph API, reducing operational toil and outage risk.",
    problemStatement:
      "Tracking application client secrets manually across multiple services risks unexpected expiration outages and consumes recurring administrative effort.",
    solution:
      "Implemented an automated lifecycle pipeline querying application credential metadata via Microsoft Graph API, generating renewed secrets safely within governed policies, and notifying stakeholders.",
    features: [
      "Automated detection of approaching client-secret expirations",
      "Programmatic credential renewal via Microsoft Graph API",
      "Governance-aligned rotation inside Azure AD B2C",
      "Elimination of repetitive manual portal renewals",
    ],
    technologies: [
      "Microsoft Azure",
      "Microsoft Graph API",
      "Azure AD B2C",
      "PowerShell / Cloud Automation",
    ],
    visualKind: "secret-renewal",
    visualCaption:
      "Sanitized lifecycle automation flow from expiry detection to governed Microsoft Graph rotation.",
    authenticityNote:
      "Sanitized Case Study: Internal credentials, tenant details, and internal runbooks are never exposed.",
    links: [],
  },
  {
    slug: "infocom-singapore",
    title: "Infocom Singapore Business Website",
    shortTitle: "Infocom Singapore",
    tagline:
      "Corporate business website built on WordPress for clean service presentation and client accessibility.",
    categories: ["Websites"],
    classification: "Client Website",
    contributors: ["janaki-ram"],
    contributionSummary:
      "Developed and configured on WordPress to deliver a structured, responsive corporate web presence.",
    overview:
      "A professional business website built with WordPress to present corporate offerings clearly across desktop and mobile devices while allowing straightforward content updates.",
    problemStatement:
      "The business needed a credible, structured online presence that non-technical team members could maintain without developer intervention for routine text updates.",
    solution:
      "Implemented a clean, responsive WordPress site architecture focused on fast page loading, organized service navigation, and maintainable content sections.",
    features: [
      "Responsive corporate layout across desktop and mobile",
      "Manageable WordPress page and content structure",
      "Clear service and business contact presentation",
      "External live deployment",
    ],
    technologies: ["WordPress", "Responsive Design", "Web Maintenance"],
    visualKind: "infocom-editorial",
    visualCaption:
      "Editorial project card linking directly to the live Infocom Singapore website.",
    authenticityNote:
      "Client branding and third-party screenshots are omitted here to respect permissions; visit the live website directly via the verified link.",
    links: [
      {
        label: "Visit Live Website",
        url: "https://infocom.sg/",
        kind: "live",
      },
    ],
  },
  {
    slug: "local-shop-management-apps",
    title: "Local Shop Management Applications",
    shortTitle: "Shop & Billing Systems",
    tagline:
      "Practical web-based and console-based billing, inventory, and invoice software for local businesses.",
    categories: ["Business Applications", "Web Applications"],
    classification: "Custom Business Solutions",
    contributors: ["janaki-ram", "lokesh"],
    contributionSummary:
      "Developed custom web and console billing/inventory solutions tailored to local retail workflows, with related public billing repositories maintained by Janaki Ram and Lokesh.",
    overview:
      "A suite of tailored web and console-based business applications built to help local retail shops manage products, update stock quantities, generate itemized bills/invoices, and maintain clean sales records.",
    problemStatement:
      "Small local businesses frequently rely on handwritten bills or complex generic accounting suites that slow down checkout and make inventory checks tedious.",
    solution:
      "Built focused, easy-to-learn billing and inventory tools—spanning lightweight console utilities and browser-based interfaces—centered on fast item lookup, accurate tax/total calculation, and invoice generation.",
    features: [
      "Product catalog and pricing management",
      "Stock and inventory quantity tracking",
      "Fast billing calculations and invoice generation",
      "Available in both web-based and lightweight console modes",
      "Clean transaction and business record storage",
    ],
    technologies: ["Java", "React.js", "C# / .NET", "MySQL", "PostgreSQL"],
    visualKind: "local-billing",
    visualCaption:
      "Representative recreated billing & inventory interface schematic (not a live client screenshot).",
    authenticityNote:
      "Shown via a representative recreated demo schematic to protect local business data.",
    links: [],
  },
  {
    slug: "mindsense-ai-mental-health",
    title: "MindSense — AI-Powered Mental Health Monitoring",
    shortTitle: "MindSense AI",
    tagline:
      "Academic AI application combining sentiment analysis, local Ollama LLM chatbot, and role-based care workflows.",
    categories: ["AI & Machine Learning", "Web Applications"],
    classification: "Academic Project",
    contributors: ["anusha"],
    contributionSummary:
      "Developed by Anusha Mudunuru, integrating Python-based sentiment analysis, Ollama LLM chatbot interactions, MongoDB persistence, and user/psychiatrist role workflows.",
    overview:
      "MindSense is an academic AI-powered mental health monitoring platform built with a MERN + Python/Ollama stack that pairs supportive conversational check-ins with sentiment tracking and psychiatrist case escalation.",
    problemStatement:
      "Individuals seeking early emotional check-ins often lack structured daily mood/sentiment tracking bridged with timely escalation to qualified professionals.",
    solution:
      "Combined a React.js and Node.js/Express web application with Python sentiment analysis and an Ollama-powered conversational assistant, protected by distinct User and Psychiatrist role-based access.",
    features: [
      "Role-based access control separating User and Psychiatrist modules",
      "Python-driven sentiment analysis on user reflections",
      "Local/hosted LLM AI chatbot integration via Ollama",
      "REST API orchestration between Node.js/Express and Python services",
      "Structured case escalation workflow for concerning sentiment trends",
    ],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Python",
      "Ollama",
      "Sentiment Analysis",
    ],
    visualKind: "mindsense",
    visualCaption:
      "Academic system preview illustrating sentiment signal flow, AI chatbot, and role-based escalation.",
    authenticityNote:
      "Academic Project: Built to demonstrate applied NLP sentiment analysis, local LLM integration, and full-stack role-based workflows.",
    links: [],
  },
  {
    slug: "hrms-mobile-application",
    title: "HRMS Mobile Application",
    shortTitle: "HRMS Mobile App",
    tagline:
      "Cross-platform Flutter & FlutterFlow workforce app for attendance, leave, expenses, and feedback.",
    categories: ["Mobile Applications"],
    classification: "Enterprise / Professional Experience",
    contributors: ["lokesh"],
    contributionSummary:
      "Built by Lokesh Yegireddy using Flutter, FlutterFlow, Firebase Authentication/Firestore, and REST API integrations.",
    overview:
      "A cross-platform Human Resource Management System mobile application designed to give employees and managers fast mobile access to daily attendance, leave requests, expense submissions, and feedback.",
    problemStatement:
      "Desktop-only HR portals create friction for employees needing to mark attendance, check leave balances, or submit expenses while away from a workstation.",
    solution:
      "Developed a responsive mobile experience using Flutter and FlutterFlow integrated with Firebase Authentication and REST APIs for synchronized workforce data.",
    features: [
      "Secure authentication via Firebase Auth",
      "Unified employee dashboard overview",
      "Daily attendance logging and history",
      "Leave request submission and status tracking",
      "Expense claim logging and review",
      "Structured employee feedback module",
    ],
    technologies: [
      "Flutter",
      "FlutterFlow",
      "Dart",
      "Firebase",
      "Firestore",
      "REST APIs",
    ],
    visualKind: "hrms-mobile",
    visualCaption:
      "Recreated mobile screen schematic highlighting HRMS dashboard, attendance, leave, and expense modules.",
    links: [],
  },
  {
    slug: "payments-web-application",
    title: "Payments Web Application",
    shortTitle: "Payments Web App",
    tagline:
      "Full-stack Java Spring Boot & React.js payments platform with transfers, profiles, and ledger history.",
    categories: ["Web Applications", "Business Applications"],
    classification: "Full-Stack Practice / Collaborative Build",
    contributors: ["janaki-ram", "anusha", "lokesh"],
    contributionSummary:
      "Java Spring Boot / Spring MVC / Hibernate / JPA backend workflows and React.js frontend transaction interfaces across team member implementations.",
    overview:
      "A full-stack payments web application implementing end-to-end user onboarding, authentication, account profile management, fund transfer workflows, and structured transaction history backed by MySQL.",
    problemStatement:
      "Demonstrating reliable, ACID-aligned money transfer flows requires tight coordination between validated frontend forms, transactional Spring Boot services, and relational persistence.",
    solution:
      "Engineered a Spring Boot & Spring MVC service layer using Hibernate/JPA over MySQL paired with a clean React.js client for transfers, balances, and transaction audit trails.",
    features: [
      "User registration and authenticated login flows",
      "Profile and account details management",
      "Validated money transfer workflows",
      "Searchable transaction history ledger",
      "Relational persistence via Hibernate, JPA, and MySQL",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "React.js",
      "Hibernate",
      "JPA",
      "MySQL",
    ],
    visualKind: "payments-flow",
    visualCaption:
      "Full-stack architecture schematic connecting React UI, Spring Boot transactional services, and MySQL.",
    links: [],
  },
  {
    slug: "rail-logistics-analytics-dashboard",
    title: "Rail Logistics Analytics Dashboard",
    shortTitle: "Rail Logistics BI",
    tagline:
      "Interactive Tableau operational dashboard developed during Anusha Mudunuru's Tata Steel internship.",
    categories: ["Data Analytics"],
    classification: "Internship Experience",
    contributors: ["anusha"],
    contributionSummary:
      "Created by Anusha Mudunuru during her Data Analytics internship at Tata Steel using Tableau.",
    overview:
      "An interactive business intelligence dashboard built in Tableau to visualize rail logistics and operational movement patterns, helping stakeholders inspect transit bottlenecks and operational distributions visually.",
    problemStatement:
      "Raw rail logistics tables make it difficult for operations teams to quickly spot corridor patterns, turnaround variations, and regional movement trends.",
    solution:
      "Structured and visualized the operational logistics dataset in Tableau with interactive filters, comparative breakdowns, and clear visual indicators.",
    features: [
      "Interactive Tableau filtering across routes and time windows",
      "Visual breakdown of rail logistics movement patterns",
      "Stakeholder-friendly KPI and trend layout",
      "Clean operational data preparation prior to visualization",
    ],
    technologies: ["Tableau", "Data Analytics", "Data Visualization", "Excel"],
    visualKind: "rail-logistics",
    visualCaption:
      "Illustrative BI dashboard schematic representing Tableau visual layout (no proprietary Tata Steel figures).",
    authenticityNote:
      "Internship Experience (Anusha Mudunuru at Tata Steel): Visual shown is a generic schematic; no proprietary company numbers or internal datasets are exposed.",
    links: [],
  },
];

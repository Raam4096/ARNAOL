import type { ProjectTypeOption } from "@/config/contact";

export type ServiceIconKey =
  | "layers"
  | "layout"
  | "smartphone"
  | "bot"
  | "workflow"
  | "cloud"
  | "barChart"
  | "globe"
  | "terminal";

export interface ServiceItem {
  id: string;
  title: string;
  icon: ServiceIconKey;
  shortDescription: string;
  detailedExplanation: string;
  deliverables: string[];
  technologies: string[];
  problemsSolved: string[];
  ctaLabel: string;
  contactProjectType: ProjectTypeOption;
}

export const servicesData: ServiceItem[] = [
  {
    id: "full-stack",
    title: "Full-Stack Development",
    icon: "layers",
    shortDescription:
      "Custom web applications, modular ERP/CRM platforms, enterprise portals, and scalable backend APIs.",
    detailedExplanation:
      "We design cohesive end-to-end software architectures connecting intuitive web interfaces with resilient REST APIs and normalized relational or document databases.",
    deliverables: [
      "Custom web applications",
      "ERP and CRM systems",
      "Backend APIs",
      "Enterprise applications",
      "Database architecture",
    ],
    technologies: [
      ".NET 8",
      "ASP.NET Core",
      "Java",
      "Spring Boot",
      "React.js",
      "Next.js",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
    ],
    problemsSolved: [
      "Replacing fragmented spreadsheets with centralized operational software.",
      "Modernizing legacy workflows into secure, role-based web systems.",
      "Building reliable APIs capable of supporting multiple client surfaces.",
    ],
    ctaLabel: "Discuss a Full-Stack Build",
    contactProjectType: "Web Application",
  },
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "layout",
    shortDescription:
      "Fast, responsive React.js, Next.js, and Angular web interfaces, portals, and operational dashboards.",
    detailedExplanation:
      "We craft accessible, responsive interfaces with crisp typography, predictable state management, and clean API integration that work smoothly across desktop, tablet, and mobile.",
    deliverables: [
      "React.js applications",
      "Next.js websites",
      "Angular applications",
      "Responsive UI development",
      "Dashboard development",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "AngularJS",
      "TypeScript",
      "Redux",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
    problemsSolved: [
      "Slow or dated customer portals hurting user trust and retention.",
      "Complex internal workflows needing clearer data visualization and navigation.",
      "Inconsistent desktop and mobile experiences across business tools.",
    ],
    ctaLabel: "Plan Your Frontend",
    contactProjectType: "Web Application",
  },
  {
    id: "mobile",
    title: "Mobile Application Development",
    icon: "smartphone",
    shortDescription:
      "Cross-platform Flutter & FlutterFlow mobile applications powered by Firebase and REST APIs.",
    detailedExplanation:
      "From internal workforce apps like HRMS portals to customer-facing mobile experiences, we build cross-platform Android and iOS apps backed by real-time authentication and API sync.",
    deliverables: [
      "Flutter applications",
      "FlutterFlow development",
      "Firebase integrations",
      "Cross-platform applications",
      "Mobile API integrations",
    ],
    technologies: [
      "Flutter",
      "FlutterFlow",
      "Dart",
      "Firebase Auth",
      "Firestore",
      "REST APIs",
    ],
    problemsSolved: [
      "Launching on both Android and iOS without maintaining two separate codebases.",
      "Giving field staff and employees mobile access to attendance, leave, and expenses.",
      "Connecting existing backend services cleanly to mobile interfaces.",
    ],
    ctaLabel: "Build a Mobile App",
    contactProjectType: "Mobile Application",
  },
  {
    id: "ai-agents",
    title: "AI & Intelligent Agents",
    icon: "bot",
    shortDescription:
      "LLM integrations, AI-assisted troubleshooting agents, chatbots, sentiment analysis, and smart workflows.",
    detailedExplanation:
      "We integrate practical AI capabilities—from local Ollama models and LLM APIs to log analysis and triage agents—focused on real operational leverage rather than gimmicks.",
    deliverables: [
      "AI agents",
      "LLM integrations",
      "AI chatbots",
      "Document and log analysis",
      "AI-powered business automation",
      "Intelligent workflow integrations",
    ],
    technologies: [
      "Python",
      "Ollama",
      "LLM APIs",
      "Sentiment Analysis",
      "Node.js",
      "GitHub Copilot Workflows",
    ],
    problemsSolved: [
      "Reducing manual time spent triaging production logs and support tickets.",
      "Adding guided conversational assistance and case escalation to web platforms.",
      "Automating structured classification and summarization across operational data.",
    ],
    ctaLabel: "Explore AI Integration",
    contactProjectType: "AI Agent",
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    icon: "workflow",
    shortDescription:
      "n8n and Apache Airflow orchestration, API bridges, data pipelines, and browser automation.",
    detailedExplanation:
      "We eliminate repetitive manual operations by connecting APIs, scheduling data pipelines, automating credential/approval lifecycles, and building reliable browser scripts.",
    deliverables: [
      "n8n automation",
      "Apache Airflow workflows",
      "Data pipeline orchestration",
      "API integrations",
      "Business process automation",
    ],
    technologies: [
      "n8n",
      "Apache Airflow",
      "PowerShell",
      "Puppeteer",
      "Microsoft Graph API",
      "REST Webhooks",
    ],
    problemsSolved: [
      "Eliminating error-prone manual data transfers between business tools.",
      "Scheduling reliable ETL and operational maintenance workflows.",
      "Automating repetitive web, credential, and reporting tasks.",
    ],
    ctaLabel: "Automate a Workflow",
    contactProjectType: "Workflow Automation",
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    icon: "cloud",
    shortDescription:
      "Azure and AWS application hosting, serverless functions, Terraform IaC, Docker, and observability.",
    detailedExplanation:
      "We deploy, automate, and monitor cloud workloads across Microsoft Azure and AWS—combining serverless compute, API gateways, containerized services, and telemetry.",
    deliverables: [
      "Azure and AWS deployments",
      "Cloud application development",
      "Infrastructure automation",
      "Monitoring and observability",
      "CI/CD integrations",
    ],
    technologies: [
      "Microsoft Azure",
      "AWS",
      "Azure Functions",
      "Azure API Management",
      "AWS Lambda",
      "EC2 / ECS / S3",
      "Terraform",
      "Docker",
      "New Relic / Splunk / KQL",
    ],
    problemsSolved: [
      "Moving applications from local machines to repeatable cloud deployments.",
      "Gaining visibility into latency, errors, and logs via Azure Monitor, Splunk, and New Relic.",
      "Automating identity, API gateway, and secret lifecycle management.",
    ],
    ctaLabel: "Architect Cloud Setup",
    contactProjectType: "Cloud Solution",
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    icon: "barChart",
    shortDescription:
      "Interactive Tableau dashboards, Python/Excel data processing, and operational business intelligence.",
    detailedExplanation:
      "We transform raw operational logs, logistics records, and business datasets into clean, decision-ready dashboards and structured reporting pipelines.",
    deliverables: [
      "Tableau dashboards",
      "Data processing",
      "Data visualization",
      "Reporting and business intelligence",
    ],
    technologies: [
      "Tableau",
      "Python",
      "Pandas",
      "NumPy",
      "Excel",
      "PostgreSQL",
      "MySQL",
    ],
    problemsSolved: [
      "Unlocking visibility into operational bottlenecks hidden inside raw spreadsheets.",
      "Giving stakeholders interactive visual filtering instead of static monthly reports.",
      "Cleaning and structuring multi-source datasets for reliable analysis.",
    ],
    ctaLabel: "Build Analytics Dashboards",
    contactProjectType: "Data Analytics",
  },
  {
    id: "wordpress-websites",
    title: "WordPress & Business Websites",
    icon: "globe",
    shortDescription:
      "Corporate websites, custom landing pages, WordPress builds, SEO structure, and ongoing maintenance.",
    detailedExplanation:
      "For businesses needing a credible, fast, easy-to-manage web presence, we deliver clean corporate websites, WordPress implementations, and conversion-focused landing pages.",
    deliverables: [
      "Corporate websites",
      "WordPress development",
      "Landing pages",
      "Business websites",
      "Website maintenance",
    ],
    technologies: [
      "WordPress",
      "Next.js",
      "Responsive Design",
      "SEO Metadata",
      "Performance Optimization",
    ],
    problemsSolved: [
      "Establishing a polished online presence that clients can easily update.",
      "Improving mobile usability, page speed, and search readiness.",
      "Maintaining and updating existing business websites reliably.",
    ],
    ctaLabel: "Launch a Business Website",
    contactProjectType: "Website Development",
  },
  {
    id: "custom-software",
    title: "Custom Software Solutions",
    icon: "terminal",
    shortDescription:
      "Standalone applications, console tools, local shop billing/inventory software, and internal utilities.",
    detailedExplanation:
      "Not every problem needs a heavy SaaS platform. We build focused, practical standalone tools, local business billing applications, and internal utilities tailored to your workflow.",
    deliverables: [
      "Standalone applications",
      "Console-based applications",
      "Local business management systems",
      "Billing and inventory applications",
      "Custom internal business tools",
    ],
    technologies: ["Java", "C# / .NET", "Python", "React.js", "MySQL", "PostgreSQL"],
    problemsSolved: [
      "Automating billing, invoicing, and stock tracking for local shops.",
      "Building lightweight internal utilities where off-the-shelf software is overbuilt.",
      "Supporting offline-friendly or low-overhead operational environments.",
    ],
    ctaLabel: "Request Custom Software",
    contactProjectType: "Custom Software",
  },
];

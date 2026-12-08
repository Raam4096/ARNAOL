import type { MemberId } from "./team";

export interface TechItem {
  name: string;
  owners: MemberId[];
  note?: string;
}

export interface TechCategory {
  id: string;
  label: string;
  accent: string;
  description: string;
  items: TechItem[];
}

export const technologyCategories: TechCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    accent: "blue",
    description: "Modern reactive interfaces, SSR/SSG web apps, and responsive design systems.",
    items: [
      { name: "React.js", owners: ["janaki-ram", "anusha", "lokesh"] },
      { name: "Next.js", owners: ["lokesh", "janaki-ram"] },
      { name: "AngularJS", owners: ["janaki-ram"] },
      { name: "TypeScript / JavaScript", owners: ["janaki-ram", "anusha", "lokesh"] },
      { name: "Redux", owners: ["lokesh"] },
      { name: "HTML5 & CSS3", owners: ["janaki-ram", "anusha", "lokesh"] },
      { name: "Tailwind CSS", owners: ["lokesh", "janaki-ram"] },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    accent: "violet",
    description: "Enterprise REST APIs, transactional services, and modular server architectures.",
    items: [
      { name: "C# & .NET 8", owners: ["janaki-ram"] },
      { name: "ASP.NET Core Web API", owners: ["janaki-ram"] },
      { name: "Java", owners: ["janaki-ram", "anusha", "lokesh"] },
      { name: "Spring Boot & Spring MVC", owners: ["janaki-ram", "anusha", "lokesh"] },
      { name: "Hibernate / JPA / JDBC", owners: ["anusha", "lokesh"] },
      { name: "Python", owners: ["anusha"] },
      { name: "Node.js / Express.js", owners: ["anusha"] },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    accent: "cyan",
    description: "Cross-platform mobile experiences with cloud auth and live API synchronization.",
    items: [
      { name: "Flutter", owners: ["lokesh"] },
      { name: "FlutterFlow", owners: ["lokesh"] },
      { name: "Dart", owners: ["lokesh"] },
      { name: "Firebase Auth", owners: ["lokesh"] },
      { name: "Cloud Firestore", owners: ["lokesh"] },
      { name: "Mobile REST APIs", owners: ["lokesh"] },
    ],
  },
  {
    id: "ai-ml",
    label: "AI & ML",
    accent: "violet",
    description: "Applied LLM integrations, autonomous triage agents, local models, and NLP.",
    items: [
      { name: "AI-Assisted Agents", owners: ["janaki-ram"] },
      { name: "LLM Integrations", owners: ["janaki-ram", "anusha"] },
      { name: "Ollama (Local LLMs)", owners: ["anusha"] },
      { name: "RCA Automation", owners: ["janaki-ram"] },
      { name: "Sentiment Analysis", owners: ["anusha"] },
      { name: "AI Chatbots", owners: ["anusha"] },
      { name: "NumPy & Pandas", owners: ["anusha"] },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    accent: "blue",
    description: "Relational integrity and flexible document stores tuned for application workloads.",
    items: [
      { name: "PostgreSQL", owners: ["janaki-ram", "anusha"] },
      { name: "MySQL", owners: ["janaki-ram", "anusha", "lokesh"] },
      { name: "MongoDB", owners: ["janaki-ram", "anusha"] },
      { name: "Firestore", owners: ["lokesh"] },
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    accent: "blue",
    description: "Serverless compute, identity governance, API gateways, and managed hosting.",
    items: [
      { name: "Microsoft Azure", owners: ["janaki-ram"] },
      { name: "Azure Function Apps", owners: ["janaki-ram"] },
      { name: "Azure API Management", owners: ["janaki-ram"] },
      { name: "Azure Static Web Apps", owners: ["janaki-ram"] },
      { name: "Azure AD B2C", owners: ["janaki-ram"] },
      { name: "AWS (Lambda, EC2, ECS, S3)", owners: ["janaki-ram"] },
    ],
  },
  {
    id: "devops",
    label: "DevOps",
    accent: "cyan",
    description: "Infrastructure as Code, containerization, and production telemetry.",
    items: [
      { name: "Terraform", owners: ["janaki-ram"] },
      { name: "Docker", owners: ["janaki-ram"] },
      { name: "New Relic", owners: ["janaki-ram"] },
      { name: "Splunk", owners: ["janaki-ram"] },
      { name: "Azure Monitor & KQL", owners: ["janaki-ram"] },
      { name: "AWS CloudWatch", owners: ["janaki-ram"] },
    ],
  },
  {
    id: "automation",
    label: "Automation",
    accent: "cyan",
    description: "Orchestrated workflows, scheduled ETL pipelines, and headless browser scripts.",
    items: [
      { name: "n8n", owners: ["janaki-ram"] },
      { name: "Apache Airflow", owners: ["janaki-ram"] },
      { name: "PowerShell Automation", owners: ["janaki-ram"] },
      { name: "Puppeteer", owners: ["lokesh"] },
      { name: "Web Scraping & Browser Ops", owners: ["lokesh"] },
      { name: "Microsoft Graph API", owners: ["janaki-ram"] },
    ],
  },
  {
    id: "analytics",
    label: "Analytics",
    accent: "violet",
    description: "Interactive business intelligence dashboards and exploratory dataset processing.",
    items: [
      { name: "Tableau", owners: ["anusha"] },
      { name: "Data Visualization", owners: ["anusha"] },
      { name: "Dashboard Development", owners: ["anusha"] },
      { name: "Data Analysis", owners: ["anusha"] },
      { name: "Excel", owners: ["anusha"] },
    ],
  },
];

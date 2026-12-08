export interface ProcessStep {
  stepNumber: string;
  id: string;
  title: string;
  summary: string;
  details: string;
  outputs: string[];
}

export const developmentProcess: ProcessStep[] = [
  {
    stepNumber: "01",
    id: "discover",
    title: "Discover",
    summary: "Understand the business requirement.",
    details:
      "We clarify operational bottlenecks, user roles, edge cases, integration constraints, and success criteria directly with you before writing code.",
    outputs: [
      "Requirement & scope brief",
      "Role & workflow mapping",
      "Recommended specialist allocation",
    ],
  },
  {
    stepNumber: "02",
    id: "design",
    title: "Design",
    summary: "Plan the architecture and user experience.",
    details:
      "We design the system topology, database schema, API contracts, AI/automation touchpoints, and clean UI wireframes tailored to real users.",
    outputs: [
      "System & cloud architecture plan",
      "Database & API contract design",
      "Responsive UI/UX structure",
    ],
  },
  {
    stepNumber: "03",
    id: "develop",
    title: "Develop",
    summary: "Build the application and integrations.",
    details:
      "Our engineers build the frontend, mobile client, backend APIs, AI agents, and workflow automations in structured milestones with transparent progress.",
    outputs: [
      "Clean, modular application code",
      "AI, API & automation integrations",
      "Regular milestone previews",
    ],
  },
  {
    stepNumber: "04",
    id: "deploy",
    title: "Deploy",
    summary: "Test, deploy, and configure the solution.",
    details:
      "We validate workflows across devices, configure cloud hosting (Vercel, Azure, or AWS), wire observability/logs, and verify environment security.",
    outputs: [
      "End-to-end validation",
      "Production cloud configuration",
      "Documentation & handover",
    ],
  },
  {
    stepNumber: "05",
    id: "support",
    title: "Support",
    summary: "Maintain, improve, and scale the application.",
    details:
      "After launch, we help monitor performance, refine features based on real user feedback, and extend integrations as your business grows.",
    outputs: [
      "Ongoing maintenance & updates",
      "Observability & troubleshooting",
      "Iterative feature expansion",
    ],
  },
];

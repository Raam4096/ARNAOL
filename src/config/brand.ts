export interface BrandNameCandidate {
  name: string;
  rationale: string;
  visualDirection: string;
}

export const brandConfig = {
  /**
   * Centralized studio brand configuration.
   * Change this single object to rebrand the entire site (header, footer, metadata,
   * WhatsApp/email templates, and open-graph titles).
   */
  name: "ARNAOL Labs",
  shortMark: "AL",
  tagline: "Build. Automate. Innovate.",
  positioning:
    "We build software, intelligent applications, and automation solutions that solve real business problems.",
  hero: {
    badge: "Collaborative Engineering & AI Studio",
    headline: "Turning Ideas Into Intelligent Digital Solutions.",
    supportingText:
      "We design, develop, and deliver scalable software applications, AI-powered solutions, and intelligent automation systems that help businesses move forward.",
    primaryCta: "Start a Project",
    secondaryCta: "Explore Our Work",
  },
  about: {
    title: "Three Developers. One Mission. Unlimited Possibilities.",
    subtitle:
      "We operate as a tight-knit collective of three software engineers with complementary specialties across full-stack architecture, AI/ML & analytics, mobile engineering, cloud infrastructure, and workflow automation.",
    collaborationNote:
      "Each member brings active industry experience from distinct engineering roles and collaborates on client engagements as an independent team—allocating the right specialists to every project requirement rather than operating as a generic staffing layer.",
    highlights: [
      {
        title: "End-to-End Delivery",
        description:
          "From architecture planning and UI/UX engineering to APIs, AI integrations, cloud deployment, and observability.",
      },
      {
        title: "Practical Engineering Experience",
        description:
          "Grounded in real enterprise portals, ERP systems, production troubleshooting workflows, mobile apps, and analytics.",
      },
      {
        title: "Multi-Stack Versatility",
        description:
          ".NET 8, Java Spring Boot, React/Next.js, Flutter, Python AI pipelines, Azure, AWS, n8n, and Tableau.",
      },
      {
        title: "Business-Focused Architecture",
        description:
          "Every technical decision ties back to maintainability, operational reliability, and measurable workflow clarity.",
      },
      {
        title: "Flexible Project Collaboration",
        description:
          "Direct communication with the engineers building your product—adaptable to MVPs, automation sprints, or full platforms.",
      },
    ],
  },
  capabilities: [
    "Full-Stack Software Development",
    "Web Application Development",
    "Mobile Application Development",
    "AI Agents & AI Integrations",
    "Workflow & Business Automation",
    "Cloud Engineering",
    "Data Engineering & Analytics",
    "Custom Enterprise Applications",
  ],
  confidentialWork: {
    title: "Not Every Solution Can Be Public.",
    description:
      "Some of our work involves custom applications, standalone software, console-based tools, and internal business solutions developed specifically for individual clients. Due to client confidentiality and private business requirements, these projects cannot always be publicly showcased. We can discuss their functionality, technical implementation, and our contributions during project discussions.",
    categories: [
      {
        title: "Standalone & Console Tools",
        detail:
          "Lightweight desktop, CLI, and local utility software engineered for focused operational tasks without cloud overhead.",
      },
      {
        title: "Internal Business Systems",
        detail:
          "Private inventory, billing, reporting, and workflow portals tailored to specific company processes and compliance rules.",
      },
      {
        title: "Enterprise Automation Scripts",
        detail:
          "Sanitized credential lifecycle, log analysis, and operational automation workflows built for internal engineering teams.",
      },
    ],
  },
  whyWorkWithUs: [
    {
      title: "Complementary Skill Sets",
      description:
        "Backend enterprise systems, cloud/DevOps, AI/ML & data analytics, and frontend/mobile craftsmanship working together.",
    },
    {
      title: "Web, Mobile, AI & Automation Under One Roof",
      description:
        "No fragmented handoffs between separate agencies for your web portal, Flutter app, AI agent, and cloud deployment.",
    },
    {
      title: "Direct Access to Builders",
      description:
        "You collaborate directly with the developers designing your architecture and writing your production code.",
    },
    {
      title: "Practical Production Experience",
      description:
        "We bring lessons from enterprise portals, CI/CD observability, and real operational bottlenecks into every client build.",
    },
    {
      title: "Flexible Engagement Scope",
      description:
        "Responsibility is allocated dynamically by requirement—whether you need one lead specialist or all three engineers.",
    },
    {
      title: "Solutions Built Around Real Needs",
      description:
        "We prioritize clear architecture, clean maintainable code, and honest scope over unnecessary complexity.",
    },
  ],
  /**
   * 3 curated studio name & suffix options documented for brand flexibility.
   */
  suggestedNames: [
    {
      name: "ARNAOL Labs",
      rationale:
        "Active studio brand. Pairs 'ARNAOL' with 'Labs' to signal applied AI engineering, rapid prototyping, and modern software architecture.",
      visualDirection:
        "Deep obsidian-navy canvas with electric blue, violet, and cyan triad-node 'A' geometry.",
    },
    {
      name: "ARNAOL Systems",
      rationale:
        "Alternative enterprise-focused suffix emphasizing scalable infrastructure, ERP platforms, and cloud reliability.",
      visualDirection:
        "Precision geometric vector emblem with slate/cobalt surfaces and crisp technical mono typography.",
    },
    {
      name: "ARNAOL Studio",
      rationale:
        "Alternative product-focused suffix highlighting end-to-end UI/UX craftsmanship across web, mobile, and automation.",
      visualDirection:
        "Modular isometric grid mark pairing indigo-cyan gradients with structured architectural spacing.",
    },
  ] satisfies BrandNameCandidate[],
  seo: {
    titleTemplate: "%s | ARNAOL Labs",
    defaultTitle: "ARNAOL Labs — Software Development, AI & Automation Studio",
    description:
      "Collaborative three-engineer software studio delivering full-stack web applications, Flutter mobile apps, AI agents, workflow automation, cloud engineering, and data analytics.",
    keywords: [
      "Software Development Studio",
      "Full-Stack Development",
      "AI Agents & LLM Integration",
      "Workflow Automation n8n Airflow",
      "Next.js React .NET Java Spring Boot",
      "Flutter Mobile Development",
      "Azure AWS Cloud Engineering",
      "Data Analytics Tableau",
    ],
  },
} as const;

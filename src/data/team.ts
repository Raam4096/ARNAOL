export type MemberId = "janaki-ram" | "anusha" | "lokesh";

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface TeamMember {
  id: MemberId;
  name: string;
  initials: string;
  /**
   * Optional path or URL to a real photograph once supplied (e.g. "/images/team/janaki-ram.jpg").
   * Leave null to display the clean initials-based avatar.
   */
  avatarUrl: string | null;
  accentColor: string;
  accentBadgeClass: string;
  accentBorderClass: string;
  accentGlowClass: string;
  designation: string;
  shortRole: string;
  currentExperience: {
    role: string;
    organization: string;
    period: string;
  };
  focusSummary: string;
  skillGroups: SkillGroup[];
  highlights: string[];
  links: {
    linkedin?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    id: "janaki-ram",
    name: "Janaki Ram Pedireddi",
    initials: "JR",
    avatarUrl: null,
    accentColor: "#3B82F6",
    accentBadgeClass:
      "bg-blue-500/12 text-blue-600 dark:text-blue-300 border-blue-500/30",
    accentBorderClass: "hover:border-blue-500/50",
    accentGlowClass: "from-blue-500/20 via-blue-500/5 to-transparent",
    designation:
      "Associate Software Engineer | Full-Stack Developer | AI & Automation Engineer | Cloud Engineer",
    shortRole: "Full-Stack, AI Agents & Cloud/DevOps",
    currentExperience: {
      role: "Associate Software Engineer",
      organization: "Zelis India",
      period: "August 2025 – Present",
    },
    focusSummary:
      "Architects .NET 8 and Java Spring Boot backends, React/Angular interfaces, Azure/AWS cloud automation, and AI-assisted production troubleshooting pipelines.",
    skillGroups: [
      {
        category: "Frontend",
        items: ["React.js", "AngularJS", "JavaScript", "HTML", "CSS"],
      },
      {
        category: "Backend",
        items: ["C#", ".NET 8", "ASP.NET Core Web API", "Java", "Spring Boot"],
      },
      {
        category: "Databases",
        items: ["PostgreSQL", "MySQL", "MongoDB"],
      },
      {
        category: "AI & Automation",
        items: [
          "AI-Assisted Agents",
          "LLM Integrations",
          "Root Cause Analysis Automation",
          "n8n",
          "Apache Airflow",
          "Data Pipeline Automation",
          "PowerShell Automation",
        ],
      },
      {
        category: "Cloud & DevOps",
        items: [
          "Microsoft Azure",
          "AWS",
          "Azure Function Apps",
          "Azure API Management",
          "Azure Static Web Apps",
          "AWS Lambda",
          "EC2",
          "ECS",
          "S3",
          "CloudWatch",
          "Terraform",
          "Docker",
        ],
      },
      {
        category: "Monitoring",
        items: ["New Relic", "Splunk", "Azure Monitor", "KQL"],
      },
    ],
    highlights: [
      "Built Azure AD B2C self-service application registration portal.",
      "Automated client-secret renewal workflows.",
      "Developed full-stack enterprise applications.",
      "Built AI-assisted production troubleshooting and RCA workflows.",
      "Developed ERP SaaS application.",
      "Worked on workflow automation and data pipelines.",
    ],
    links: {
      linkedin: "https://www.linkedin.com/in/janaki-ram-pedireddi/",
    },
  },
  {
    id: "anusha",
    name: "Anusha Mudunuru",
    initials: "AM",
    avatarUrl: null,
    accentColor: "#8B5CF6",
    accentBadgeClass:
      "bg-violet-500/12 text-violet-600 dark:text-violet-300 border-violet-500/30",
    accentBorderClass: "hover:border-violet-500/50",
    accentGlowClass: "from-violet-500/20 via-violet-500/5 to-transparent",
    designation:
      "Java Full-Stack Developer | Python Developer | AI/ML & Data Analytics Enthusiast",
    shortRole: "Java Full-Stack, Python AI/ML & Analytics",
    currentExperience: {
      role: "Graduate Engineer Trainee",
      organization: "HCLTech",
      period: "January 2026 – Present",
    },
    focusSummary:
      "Specializes in Java Spring Boot full-stack development, Python-based ML & sentiment workflows, local/hosted LLM chatbots, and Tableau business intelligence dashboards.",
    skillGroups: [
      {
        category: "Backend",
        items: [
          "Java",
          "Spring Boot",
          "Spring MVC",
          "Hibernate",
          "JPA",
          "JDBC",
          "Python",
          "REST APIs",
        ],
      },
      {
        category: "Frontend",
        items: ["React.js", "JavaScript", "HTML", "CSS"],
      },
      {
        category: "Databases",
        items: ["MySQL", "PostgreSQL", "MongoDB"],
      },
      {
        category: "AI & Machine Learning",
        items: [
          "Python ML Development",
          "NumPy",
          "Pandas",
          "ML Fundamentals",
          "AI & LLM Integrations",
          "Ollama",
          "Sentiment Analysis",
          "AI Chatbot Development",
        ],
      },
      {
        category: "Data Analytics",
        items: [
          "Tableau",
          "Data Analysis",
          "Data Visualization",
          "Dashboard Development",
          "Excel",
        ],
      },
    ],
    highlights: [
      "Developed MindSense, an AI-powered mental health monitoring application.",
      "Implemented sentiment analysis and AI chatbot integrations.",
      "Worked on Java full-stack applications.",
      "Developed Tableau dashboards for rail logistics data during an internship at Tata Steel.",
    ],
    links: {
      linkedin: "https://www.linkedin.com/in/mudunuru-anusha",
    },
  },
  {
    id: "lokesh",
    name: "Lokesh Yegireddy",
    initials: "LY",
    avatarUrl: null,
    accentColor: "#06B6D4",
    accentBadgeClass:
      "bg-cyan-500/12 text-cyan-600 dark:text-cyan-300 border-cyan-500/30",
    accentBorderClass: "hover:border-cyan-500/50",
    accentGlowClass: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    designation:
      "Frontend Developer | Flutter Developer | Mobile Application Developer | Java Backend Developer",
    shortRole: "React/Next.js Frontend, Flutter Mobile & Java",
    currentExperience: {
      role: "Frontend Developer",
      organization: "Fulcrum Global Technologies",
      period: "November 2025 – Present",
    },
    focusSummary:
      "Crafts responsive React & Next.js web applications, cross-platform Flutter & FlutterFlow mobile experiences with Firebase, Java Spring Boot APIs, and Puppeteer browser automation.",
    skillGroups: [
      {
        category: "Frontend",
        items: [
          "React.js",
          "Next.js",
          "JavaScript",
          "HTML5",
          "CSS3",
          "Redux",
          "Responsive Web Design",
        ],
      },
      {
        category: "Mobile",
        items: [
          "Flutter",
          "FlutterFlow",
          "Dart",
          "Firebase",
          "Firebase Authentication",
          "Firestore",
          "REST API Integrations",
        ],
      },
      {
        category: "Backend",
        items: [
          "Java",
          "Spring Boot",
          "Spring MVC",
          "JDBC",
          "JSP",
          "Servlets",
          "MySQL",
        ],
      },
      {
        category: "Automation",
        items: ["Puppeteer", "Web Scraping", "Browser Automation"],
      },
    ],
    highlights: [
      "Developed responsive web applications using React.js and Next.js.",
      "Worked on HRMS mobile application using Flutter and FlutterFlow.",
      "Implemented Firebase authentication and API integrations.",
      "Developed Java Spring Boot application workflows.",
    ],
    links: {
      linkedin: "https://www.linkedin.com/in/lokesh-yegireddy-100720278/",
    },
  },
];

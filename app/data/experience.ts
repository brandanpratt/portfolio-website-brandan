export type Role = {
  org: string;
  unit?: string;
  title: string;
  /** Contract, Full-time, Internship… */
  type?: string;
  start: string;
  end: string;
  summary?: string;
  highlights: string[];
  /** Only tools confirmed for this role (LinkedIn, résumé or project data). */
  stack?: string[];
};

// Government work is described by capability only; individual projects are not named publicly.
export const governmentProjectCount = 8;

export const governmentWork = [
  { title: "Citizen-facing digital services", body: "Public portals and online services used by residents and businesses across The Bahamas." },
  { title: "Payments & integrations", body: "REST API integrations connecting internal systems, payment flows and partner agencies." },
  { title: "Identity & records systems", body: "Registration, verification and credential workflows with role-based access and audit trails." },
  { title: "Internal tools & reporting", body: "Back-office applications and SQL-driven reporting that keep public-sector teams running." },
] as const;

export const experience: Role[] = [
  {
    org: "Ministry of Innovation and National Development",
    unit: "MIND",
    title: "Software Engineer",
    start: "Aug 2026",
    end: "Present",
    highlights: [
      "Develop and customize frontend and backend components for national digital identity and digital wallet initiatives built on a modular, standards-based architecture using TypeScript, Java, React, and React Native.",
      "Define, validate, and maintain API contracts, OIDC authentication integrations, and test vectors to ensure reliable, standards-compliant interoperability across services.",
      "Support containerized application deployments and environment workflows utilizing Docker, Kubernetes, and Vercel.",
      "Collaborate across cross-cultural teams with international technical partners and vendors, participating in agile sprint planning, technical alignment, and documentation via Jira, Confluence, and Slack.",
    ],
    stack: ["TypeScript", "Java", "React", "React Native", "OIDC", "Docker", "Kubernetes"],
  },
  {
    org: "Ministry of Economic Affairs",
    unit: "Digital Transformation Unit",
    title: "Software Engineer",
    type: "Contract",
    start: "Aug 2023",
    end: "Aug 2026",
    highlights: [
      "Architected, developed, and maintained enterprise public-sector web applications and digital service portals.",
      "Built and supported REST API integrations across internal and public-facing systems, ensuring reliable cross-platform data exchange.",
      "Developed and optimized complex SQL queries across relational databases to support backend logic, reporting workflows, and production data integrity.",
      "Identified, troubleshot, and resolved escalated production issues across application and infrastructure layers, maintaining high system stability under change-management governance.",
      "Collaborated with analysts, stakeholders, and leadership to gather requirements, document technical architecture, and execute full SDLC releases.",
    ],
    stack: ["PHP", "JavaScript", "SQL", "MariaDB", "REST APIs"],
  },
  {
    org: "Plato Alpha Designs",
    title: "Full-Stack Developer",
    start: "Aug 2022",
    end: "Jul 2023",
    highlights: [
      "Developed, maintained, and enhanced full-stack client web applications, including an internal business management platform supporting organizational workflows.",
      "Administered Linux-based hosting environments, cloud deployments, SSL certificate management, and vulnerability remediation.",
      "Built and maintained reliable deployment workflows and provided ongoing application and infrastructure-level troubleshooting.",
    ],
    stack: ["Laravel", "React", "MySQL", "AWS", "Linux"],
  },
  {
    org: "Bahamas First General Insurance",
    title: "Software Developer",
    start: "May 2021",
    end: "Jul 2022",
    highlights: [
      "Designed and implemented front-end and back-end application features aligned with business requirements and user needs.",
      "Collaborated with cross-functional teams to ship features, resolve bugs, and maintain legacy production systems.",
      "Produced clear technical documentation to streamline onboarding and long-term application maintenance.",
    ],
  },
];

export const education = {
  school: "Bahamas Technical & Vocational Institute",
  program: "Network Engineering",
  start: "Aug 2020",
  end: "Jan 2023",
  coursework: ["Linux Administration", "Database Management", "Python", "Java", "IT Fundamentals"],
} as const;

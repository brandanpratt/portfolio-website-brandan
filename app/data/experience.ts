export type Role = {
  org: string;
  unit?: string;
  title: string;
  /** Contract, Full-time, Internship… */
  type?: string;
  start: string;
  end: string;
  /** An earlier title at the same organisation, e.g. an internship before a hire. */
  earlier?: { title: string; start: string; end: string };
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
    org: "Ministry of Innovation & National Development",
    title: "Software Developer",
    type: "Contract",
    start: "Aug 2026",
    end: "Present",
    highlights: [],
  },
  {
    org: "Ministry of Economic Affairs",
    unit: "Digital Transformation Unit",
    title: "Software Engineer",
    type: "Contract",
    start: "Aug 2023",
    end: "Aug 2026",
    summary: `Built and supported government applications for the Digital Transformation Unit, contributing to ${governmentProjectCount} national systems spanning ${governmentWork
      .map((g) => g.title.toLowerCase())
      .join(", ")
      .replace(/, ([^,]*)$/, " and $1")}.`,
    highlights: [
      "Worked with stakeholders, analysts and leadership to turn requirements into working applications.",
      "Built and supported REST API integrations between internal and public-facing systems.",
      "Wrote and tuned the SQL behind backend logic, reporting workflows and data integrity in production.",
      "Troubleshot production issues and supported the full SDLC, from development and testing to deployment and post-launch support.",
      "Kept technical documentation current and shipped changes through formal change management.",
    ],
    stack: ["PHP", "JavaScript", "SQL", "MariaDB", "REST APIs"],
  },
  {
    org: "Plato Alpha Designs",
    title: "Full-Stack Developer",
    type: "Full-time",
    start: "Aug 2022",
    end: "Aug 2023",
    earlier: { title: "Intern", start: "Jul 2022", end: "Aug 2022" },
    highlights: [
      "Built new features for TriblockHR, a proprietary HR management platform, using Laravel and React.",
      "Built an automation that uploaded airport flight schedules and shipping times to Dropbox and fed them into REV TV's weather and advertising channel.",
      "Automated application updates stored on AWS, cutting manual errors.",
      "Maintained the REV website and ran Linux hosting: deployments, configuration, monitoring, SSL and vulnerability fixes.",
      "As an intern, led a small team redesigning the Plato Alpha website, building a headless Laravel CMS for blogs, users and case studies.",
    ],
    stack: ["Laravel", "React", "MySQL", "AWS", "Linux", "Dropbox API"],
  },
  {
    org: "Bahamas First General Insurance",
    title: "Software Developer",
    type: "Contract",
    start: "Aug 2021",
    end: "Jul 2022",
    earlier: { title: "IT Intern", start: "May 2021", end: "Aug 2021" },
    highlights: [
      "Automated product build processes, speeding up development.",
      "Designed and built user interfaces and back-end features against business requirements.",
      "Wrote technical documentation that kept work clear across development teams.",
      "As an intern, built and configured insurance products on a development server from business analyst specifications.",
    ],
  },
];

export const education = {
  school: "Bahamas Technical & Vocational Institute",
  detail: "Associate's degree coursework in Network Engineering (completed), Aug 2020 – Jan 2023",
  coursework: ["Linux Administration", "Database Management", "Python", "Java", "IT Fundamentals"],
  certifications: ["CompTIA IT Fundamentals+ (ITF+), 2021"],
} as const;

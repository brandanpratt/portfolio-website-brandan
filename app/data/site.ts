export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-website-brandan.vercel.app"
).replace(/\/$/, "");

export const site = {
  name: "Brandan Pratt",
  shortName: "Brandan",
  title: "Software Engineer | Full-Stack & API Integrations | Data Engineering",
  /** Short form for tight spots (OG footer, page titles). */
  role: "Software Engineer",
  tagline: "Full-stack engineering, API integrations and data engineering.",
  summary:
    "Software Engineer with 5+ years of experience delivering enterprise web applications, digital identity solutions, and production support across government and private sector environments. Specialized in full-stack development, REST API integration, SQL optimization, and workflow automation.",
  description:
    "Brandan Pratt is a software engineer in Nassau, The Bahamas, with 5+ years delivering enterprise web applications, digital identity solutions, REST API integrations and SQL-backed systems. Available for part-time, asynchronous, and deliverable-based contract engagements.",
  location: "Nassau, The Bahamas",
  timezone: "America/Nassau",
  availability: "Available for part-time, asynchronous, and deliverable-based contract engagements (EST/AST).",
  yearsExperience: 5,
  email: "brandan.pratt1@gmail.com",
  resume: "/brandan-pratt-resume.pdf",
  booking: {
    discovery: process.env.NEXT_PUBLIC_CAL_URL ?? "https://cal.com/brandan-pratt-eytpru/30min",
    intro: "https://cal.com/brandan-pratt-eytpru/15min",
  },
  links: {
    github: "https://github.com/brandanpratt",
    linkedin: "https://www.linkedin.com/in/brandan-p-267549114/",
    x: "https://x.com/brxn94",
  },
  githubUser: "brandanpratt",
} as const;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-website-brandan.vercel.app"
).replace(/\/$/, "");

export const site = {
  name: "Brandan Pratt",
  shortName: "Brandan",
  title: "Software Developer",
  tagline: "I build fast, reliable software for the web.",
  description:
    "Brandan Pratt is a software developer in Nassau, The Bahamas, with 5+ years building enterprise web applications, REST API integrations and database-driven systems for government and private-sector teams.",
  location: "Nassau, The Bahamas",
  timezone: "America/Nassau",
  availability: "Open to new roles & select projects",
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

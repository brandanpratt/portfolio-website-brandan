export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-website-brandan.vercel.app"
).replace(/\/$/, "");

export const site = {
  name: "Brandan Pratt",
  shortName: "Brandan",
  title: "Software Developer",
  tagline: "I build fast, reliable software for the web.",
  description:
    "Brandan Pratt is a full-stack software developer based in Nassau, The Bahamas, building production web applications, APIs, and digital systems for teams in the Caribbean and remotely worldwide.",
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

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Writing" },
] as const;

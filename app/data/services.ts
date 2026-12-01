export type Service = {
  slug: string;
  name: string;
  kind: "build" | "advise";
  summary: string;
  startingAt: string;
  cadence?: string;
  timeline: string;
  outcomes: string[];
  idealFor: string;
};

export const services: Service[] = [
  {
    slug: "web-app-development",
    name: "Full-Stack Web Apps",
    kind: "build",
    summary:
      "End-to-end web applications, customer portals, and SaaS products — from database schema and auth to a fast, responsive UI.",
    startingAt: "$2,500",
    timeline: "2–8 weeks",
    outcomes: [
      "Production web app built with Next.js, React, TypeScript, or Laravel",
      "Clean database design, authentication, and role-based permissions",
      "Payments, dashboards, and third-party API integrations",
      "Deployment, monitoring, and CI/CD setup",
    ],
    idealFor: "Founders and teams who need a dependable product shipped cleanly.",
  },
  {
    slug: "apis-backend-systems",
    name: "APIs & Backend Systems",
    kind: "build",
    summary:
      "REST APIs, internal tools, and data pipelines that connect your existing software, clean up manual workflows, and hold up under real load.",
    startingAt: "$2,000",
    timeline: "2–5 weeks",
    outcomes: [
      "Well-structured REST APIs with validation, logging, and clear docs",
      "SQL query optimisation and reliable data migrations",
      "Automated background jobs, webhooks, and third-party syncs",
      "Linux / AWS hosting, SSL, and deployment automation",
    ],
    idealFor: "Teams outgrowing spreadsheets or stitching together disconnected tools.",
  },
  {
    slug: "ai-product-features",
    name: "Practical AI Features",
    kind: "build",
    summary:
      "Thoughtful AI capabilities wired directly into your product — semantic search, document parsing, and assistive workflows with proper guardrails.",
    startingAt: "$2,500",
    timeline: "2–6 weeks",
    outcomes: [
      "LLM and tool-calling features integrated into your existing app",
      "Structured outputs, validation, and human-in-the-loop controls",
      "Latency, rate-limit, and cost monitoring",
      "Clear documentation so your team can maintain it",
    ],
    idealFor: "Products where AI solves a real user problem without adding fluff.",
  },
  {
    slug: "architecture-code-review",
    name: "Architecture & Code Review",
    kind: "advise",
    summary:
      "A senior developer's eyes on your codebase: untangling bottlenecks, planning a migration, or helping your team ship faster with confidence.",
    startingAt: "$750",
    timeline: "1–2 weeks",
    outcomes: [
      "Full walkthrough of your architecture, queries, and deployment setup",
      "Prioritised list of performance, security, and maintainability fixes",
      "Clear technical roadmap your team can execute right away",
      "Optional ongoing pairing or monthly advisory",
    ],
    idealFor: "Teams with a growing codebase that needs structure or a second opinion.",
  },
];

export const engagementProcess = [
  {
    step: "01",
    title: "Scope",
    body: "We walk through what you're trying to build, the users it serves, and the constraints. You get a clear plan and fixed quote before any code is written.",
  },
  {
    step: "02",
    title: "Prototype",
    body: "I put a working slice in your hands early so you can click through real software and refine the flow before we lock everything in.",
  },
  {
    step: "03",
    title: "Build",
    body: "Clean, tested, maintainable code across frontend, backend, and database — built with the same rigour I apply to national government systems.",
  },
  {
    step: "04",
    title: "Ship & Support",
    body: "Smooth deployment, documentation, and handover so your team owns the codebase — with ongoing support if you want it.",
  },
] as const;

export const payments = {
  summary: "Invoices in USD or BSD. Crypto accepted.",
  crypto: ["USDC", "BTC", "ETH"],
  terms: "Project work is typically 50% upfront and 50% on delivery; retainers are billed monthly in advance.",
} as const;

export const faqs = [
  {
    q: "Do you work with clients outside The Bahamas?",
    a: "Yes. I work remotely with teams across the Caribbean, the US, Canada, the UK, and beyond. Nassau is on US Eastern time, which makes day-to-day collaboration easy.",
  },
  {
    q: "What does \"starting at\" mean?",
    a: "It's the baseline for a typical, well-scoped project. After an intro call, I send a fixed quote with clear deliverables so there are no surprise invoices.",
  },
  {
    q: "What tech stack do you usually build with?",
    a: "Mostly TypeScript, React, Next.js, Node.js, Laravel/PHP, and PostgreSQL or MySQL — hosted on Vercel, AWS, or Linux servers depending on what fits your team best.",
  },
  {
    q: "How do you accept payment?",
    a: `Bank transfer or card in USD or BSD, and crypto (${payments.crypto.join(", ")}). ${payments.terms}`,
  },
  {
    q: "Who owns the code and IP?",
    a: "You do. Once the project is paid in full, all source code, repositories, and assets belong to you.",
  },
  {
    q: "Can you join an existing engineering team?",
    a: "Yes — I'm comfortable jumping into existing repos, opening PRs, reviewing code, and collaborating with in-house developers or designers.",
  },
] as const;

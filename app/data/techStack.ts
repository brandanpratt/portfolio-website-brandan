/**
 * Tools Brandan works with, grouped for the Toolkit section.
 * Source: the December 2026 résumé's Technical Skills section.
 */
export type ToolGroup = { label: string; items: string[] };

export const toolkit: ToolGroup[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Java", "PHP", "SQL (Advanced)", "Python (Intermediate)"] },
  {
    label: "Frameworks & APIs",
    items: ["React", "React Native", "Node.js", "Laravel", "REST APIs", "OIDC", "API Contracts", "Postman"],
  },
  {
    label: "Data & Databases",
    items: ["MySQL", "MariaDB", "Database Design", "Query Optimization", "PySpark", "Delta Lake"],
  },
  {
    label: "Infrastructure & DevOps",
    items: ["Docker", "Kubernetes", "Linux Administration", "AWS EC2", "AWS CodeDeploy", "Vercel", "GitHub"],
  },
  {
    label: "AI & Automation",
    items: ["LLM API Integration (OpenAI)", "Workflow Automation (n8n)", "AI-Assisted Development (Cursor)"],
  },
  {
    label: "Collaboration & Delivery",
    items: ["Jira", "Confluence", "Slack", "Agile Sprint Planning", "Requirements Gathering", "Change Management"],
  },
];

/** Flat list for the chat assistant's knowledge. */
export const techStack = toolkit.flatMap((g) => g.items.map((name) => ({ name, group: g.label })));

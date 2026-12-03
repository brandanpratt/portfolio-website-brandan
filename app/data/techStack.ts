/**
 * Tools Brandan works with, grouped for the Toolkit section.
 * Sources: résumé skills, LinkedIn role descriptions and the project data.
 */
export type ToolGroup = { label: string; items: string[] };

export const toolkit: ToolGroup[] = [
  { label: "Languages", items: ["JavaScript", "TypeScript", "PHP", "SQL", "Python", "Go"] },
  { label: "Frameworks & APIs", items: ["Laravel", "React", "Next.js", "Node.js", "Tailwind CSS", "REST APIs", "Postman"] },
  { label: "Databases & data", items: ["MySQL", "MariaDB", "PostgreSQL", "Snowflake", "Apache Airflow", "Pandas"] },
  { label: "Infrastructure", items: ["Linux", "Docker", "AWS EC2", "AWS CodeDeploy", "GitHub", "Vercel"] },
  { label: "AI tools", items: ["Claude", "Cursor", "ChatGPT", "Vercel AI SDK"] },
  {
    label: "Ways of working",
    items: ["Requirements gathering", "Technical documentation", "Change management", "Production support"],
  },
];

/** Flat list for the chat assistant's knowledge. */
export const techStack = toolkit.flatMap((g) => g.items.map((name) => ({ name, group: g.label })));

import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "../data/projects";
import { SubpageShell } from "../components/layout/SubpageShell";
import { ArrowUpRight } from "../components/ui/Icons";

export const metadata: Metadata = {
  title: "Project Archive",
  description:
    "Every project by Brandan Pratt: government digital services, SaaS platforms, data pipelines and websites, built for users in The Bahamas and beyond.",
  alternates: { canonical: "/work" },
};

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export default function WorkPage() {
  return (
    <SubpageShell title="All Projects">
      <table className="w-full border-collapse text-left">
        <thead className="sticky top-0 z-10 border-b border-rule bg-canvas/75 px-6 py-5 backdrop-blur">
          <tr>
            <th className="py-4 pr-8 text-sm font-semibold text-fg">Year</th>
            <th className="py-4 pr-8 text-sm font-semibold text-fg">Project</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-fg lg:table-cell">Made at</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-fg lg:table-cell">Built with</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-fg sm:table-cell">Link</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.slug} className="border-b border-rule/60 last:border-none">
              <td className="py-4 pr-4 align-top text-sm">
                <div className="translate-y-px">{p.year ?? "—"}</div>
              </td>
              <td className="py-4 pr-4 align-top font-semibold leading-snug text-fg">
                <Link href={`/work/${p.slug}`} className="hover:text-accent focus-visible:text-accent">
                  {p.title}
                </Link>
                <p className="mt-1 text-xs font-normal text-fg-subtle lg:hidden">{p.client}</p>
              </td>
              <td className="hidden py-4 pr-4 align-top text-sm lg:table-cell">
                <div className="translate-y-px">{p.client}</div>
              </td>
              <td className="hidden py-4 pr-4 align-top lg:table-cell">
                <ul className="flex -translate-y-1.5 flex-wrap">
                  {p.stack.map((s) => (
                    <li key={s} className="my-1 mr-1.5">
                      <span className="pill">{s}</span>
                    </li>
                  ))}
                </ul>
              </td>
              <td className="hidden py-4 align-top sm:table-cell">
                {p.liveUrl || p.repoUrl ? (
                  <a
                    href={p.liveUrl ?? p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-baseline text-sm font-medium leading-tight hover:text-accent focus-visible:text-accent"
                  >
                    <span>{host((p.liveUrl ?? p.repoUrl)!)}</span>
                    <ArrowUpRight className="ml-1 h-3 w-3 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="text-sm text-fg-subtle">Case study</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </SubpageShell>
  );
}

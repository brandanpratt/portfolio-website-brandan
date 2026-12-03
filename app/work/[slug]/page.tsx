import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/app/data/site";
import { getProject, projects } from "@/app/data/projects";
import { SubpageShell } from "@/app/components/layout/SubpageShell";
import { Card, CardList, Tags } from "@/app/components/home/Card";
import { ArrowUpRight } from "@/app/components/ui/Icons";
import { JsonLd, personId } from "@/app/lib/jsonld";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, ...(project.images[0] && { images: [project.images[0]] }) },
  };
}

export default async function CaseStudy({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const links = [
    project.liveUrl && { href: project.liveUrl, label: "Visit live site" },
    project.repoUrl && { href: project.repoUrl, label: "View source" },
  ].filter((l): l is { href: string; label: string } => !!l);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.summary,
          url: `${SITE_URL}/work/${project.slug}`,
          creator: { "@id": personId },
          keywords: project.stack.join(", "),
          ...(project.images[0] && { image: `${SITE_URL}${project.images[0]}` }),
        }}
      />
      <SubpageShell
        title={project.title}
        back={{ href: "/work", label: "All Projects" }}
        width="max-w-screen-md"
        intro={
          <>
            <p className="text-xs font-semibold uppercase tracking-wide text-fg-subtle">
              {project.category} · {project.client}
              {project.year && ` · ${project.year}`}
            </p>
            <p className="mt-3 text-lg">{project.summary}</p>
            <Tags items={project.stack} label="Technologies used" />
            {links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-6">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-baseline font-semibold text-fg hover:text-accent focus-visible:text-accent"
                  >
                    {l.label}
                    <ArrowUpRight className="ml-1 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </div>
            )}
          </>
        }
      >
        <article>
          {project.images[0] && (
            <div className="relative aspect-[16/9] overflow-hidden rounded-md ring-1 ring-rule">
              <Image src={project.images[0]} alt={`${project.title} screenshot`} fill priority sizes="(min-width: 768px) 672px, 100vw" className="object-cover object-top" />
            </div>
          )}

          <div className="mt-16 space-y-14">
            <section>
              <h2 className="eyebrow mb-4">The problem</h2>
              <p className="text-lg leading-relaxed">{project.problem}</p>
            </section>
            <section>
              <h2 className="eyebrow mb-4">The approach</h2>
              <ul className="space-y-3">
                {project.approach.map((a) => (
                  <li key={a} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="text-accent">▹</span>
                    {a}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="eyebrow mb-4">The outcome</h2>
              <p className="text-lg leading-relaxed text-fg">{project.outcome}</p>
            </section>
          </div>

          {project.images.length > 1 && (
            <div className="mt-16 grid gap-5 sm:grid-cols-2">
              {project.images.slice(1).map((src, i) => (
                <div key={src} className="relative aspect-[16/10] overflow-hidden rounded-md ring-1 ring-rule">
                  <Image src={src} alt={`${project.title} screen ${i + 2}`} fill sizes="(min-width: 768px) 336px, 100vw" className="object-cover object-top" />
                </div>
              ))}
            </div>
          )}
        </article>

        <section className="mt-24" aria-label="More projects">
          <h2 className="eyebrow mb-8">More projects</h2>
          <CardList>
            {others.map((p) => (
              <Card key={p.slug} aside={p.year ?? p.category} title={p.title} href={`/work/${p.slug}`}>
                <p>{p.summary}</p>
              </Card>
            ))}
          </CardList>
        </section>
      </SubpageShell>
    </>
  );
}

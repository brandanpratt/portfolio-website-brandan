import Image from "next/image";
import type { ReactNode } from "react";
import { site } from "./data/site";
import { featuredProjects, type Project } from "./data/projects";
import { education, experience } from "./data/experience";
import { toolkit } from "./data/techStack";
import { getAllPosts } from "./lib/blog";
import { Intro } from "./components/home/Intro";
import { Card, CardList, MoreLink, Tags } from "./components/home/Card";

const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "toolkit", label: "Toolkit" },
  { id: "projects", label: "Projects" },
  { id: "writing", label: "Writing" },
] as const;

function HomeSection({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={label} className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
      {/* Sticky heading on small screens; visually hidden on large screens where the side nav labels sections. */}
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-canvas/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="eyebrow">{label}</h2>
      </div>
      {children}
    </section>
  );
}

function A({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:/.test(href);
  return (
    <a href={href} className="link-accent" {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </a>
  );
}

function Thumb({ project }: { project: Project }) {
  const frame =
    "rounded border-2 border-fg/10 transition group-hover:border-fg/30 motion-reduce:transition-none sm:order-1 sm:col-span-2";
  if (project.images[0]) {
    return (
      <Image
        src={project.images[0]}
        alt=""
        width={200}
        height={112}
        loading="lazy"
        className={`aspect-video w-full max-w-[200px] object-cover object-left-top ${frame}`}
      />
    );
  }
  return (
    <div aria-hidden className={`flex aspect-video w-full max-w-[200px] items-end bg-canvas-2 p-3 ${frame}`}>
      <span className="text-[0.65rem] font-semibold uppercase tracking-wider text-fg-subtle">{project.category}</span>
    </div>
  );
}

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
      <div className="lg:flex lg:justify-between lg:gap-4">
        <Intro sections={sections} />

        <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
          <HomeSection id="about" label="About">
            <div className="space-y-4">
              <p>
                I like owning the whole system, from SQL schemas and REST APIs to the interface people actually click.
                For the past {site.yearsExperience}+ years I&apos;ve built and supported software that has to hold up in
                production: public-sector web applications and service portals, digital identity and wallet components,
                insurance systems and client platforms for <span className="font-medium text-fg">The Bahamas</span> and
                beyond.
              </p>
              <p>
                I&apos;m currently a software engineer at the{" "}
                <span className="font-medium text-fg">Ministry of Innovation and National Development</span>, working on
                standards-based identity components, API contracts and OIDC integrations alongside international technical
                partners. Before that I spent three years in the Ministry of Economic Affairs&apos; Digital Transformation
                Unit building service portals, REST API integrations and SQL-backed reporting, after full-stack roles at
                Plato Alpha Designs and Bahamas First General Insurance.
              </p>
              <p>
                Outside the day job I build data pipelines with PySpark and Delta Lake and LLM-powered automations with the
                OpenAI API and n8n, and I write about <A href="/blog">shipping software with AI</A> without the hype. I
                studied network engineering at {education.school.replace(" & ", " and ")}.
              </p>
              <p>
                For contract work I collaborate asynchronously across EST/AST, with clearly scoped deliverables, written
                updates and documented handover. The best way to reach me is{" "}
                <A href={`mailto:${site.email}`}>email</A>, or <A href="/contact">book a short call</A>.
              </p>
            </div>
          </HomeSection>

          <HomeSection id="experience" label="Experience">
            <CardList>
              {experience.map((r) => (
                <Card
                  key={r.org}
                  aside={`${r.start} — ${r.end}`}
                  title={`${r.title} · ${r.org}`}
                  subtitle={
                    (r.unit || r.type) && (
                      <span className="block text-sm">{[r.unit, r.type].filter(Boolean).join(" · ")}</span>
                    )
                  }
                  tags={r.stack}
                >
                  {(r.summary || r.highlights.length > 0) && (
                    <>
                      {r.summary && <p>{r.summary}</p>}
                      {r.highlights.length > 0 && (
                        <ul className={`space-y-1 ${r.summary ? "mt-2" : ""}`}>
                          {r.highlights.map((h) => (
                            <li key={h} className="flex gap-2">
                              <span aria-hidden className="text-accent">▹</span>
                              {h}
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  )}
                </Card>
              ))}
            </CardList>
            <h3 className="eyebrow mb-4 mt-12">Education</h3>
            <CardList>
              <Card
                aside={`${education.start} — ${education.end}`}
                title={`${education.program} · ${education.school}`}
              >
                <p>Relevant coursework: {education.coursework.join(", ")}.</p>
              </Card>
            </CardList>
            <MoreLink href={site.resume} external>
              View Full Résumé
            </MoreLink>
          </HomeSection>

          <HomeSection id="toolkit" label="Toolkit">
            <p className="mb-8">The languages, frameworks and tools I use day to day.</p>
            <dl className="space-y-6">
              {toolkit.map((g) => (
                <div key={g.label} className="grid gap-1 sm:grid-cols-8 sm:gap-8 md:gap-4">
                  <dt className="pt-2 text-xs font-semibold uppercase tracking-wide text-fg-subtle sm:col-span-2">{g.label}</dt>
                  <dd className="sm:col-span-6">
                    <Tags items={g.items} label={g.label} />
                  </dd>
                </div>
              ))}
            </dl>
          </HomeSection>

          <HomeSection id="projects" label="Projects">
            <CardList>
              {featuredProjects.map((p) => (
                <Card
                  key={p.slug}
                  aside={<Thumb project={p} />}
                  asideAfterOnMobile
                  title={p.title}
                  href={`/work/${p.slug}`}
                  subtitle={
                    <span className="text-xs">
                      {p.client}
                      {p.year && ` · ${p.year}`}
                    </span>
                  }
                  tags={p.stack.slice(0, 6)}
                >
                  <p>{p.summary}</p>
                </Card>
              ))}
            </CardList>
            <MoreLink href="/work">View Full Project Archive</MoreLink>
          </HomeSection>

          {posts.length > 0 && (
            <HomeSection id="writing" label="Writing">
              <CardList>
                {posts.map((post) => (
                  <Card
                    key={post.slug}
                    aside={new Date(post.date).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })}
                    title={post.title}
                    href={`/blog/${post.slug}`}
                    subtitle={<span className="text-xs">{post.readingTime}</span>}
                  >
                    <p>{post.description}</p>
                  </Card>
                ))}
              </CardList>
              <MoreLink href="/blog">View All Writing</MoreLink>
            </HomeSection>
          )}

          <footer className="max-w-md pb-16 text-sm text-fg-subtle sm:pb-0">
            <p className="mb-4 flex flex-wrap gap-x-4 gap-y-1">
              <A href={`mailto:${site.email}`}>{site.email}</A>
              <A href={site.links.github}>GitHub</A>
              <A href={site.links.linkedin}>LinkedIn</A>
            </p>
            <p className="mb-2">© 2026 {site.name}. All rights reserved.</p>
            <p>
              Designed and built by {site.name}. Made with <A href="https://nextjs.org/">Next.js</A> and{" "}
              <A href="https://tailwindcss.com/">Tailwind CSS</A>, deployed on <A href="https://vercel.com/">Vercel</A>, set
              in Inter. Layout inspired by <A href="https://brittanychiang.com/">Brittany Chiang</A>.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}

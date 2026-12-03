import Link from "next/link";
import { site } from "./data/site";
import { services } from "./data/services";
import { featuredProjects, projects } from "./data/projects";
import { governmentProjectCount } from "./data/experience";
import { getAllPosts } from "./lib/blog";
import { CtaBand, PostCard, ProjectCard, ServiceCard, StackList } from "./components/cards";
import { Arrow, ButtonLink } from "./components/ui/Button";
import { Reveal } from "./components/ui/Reveal";
import { Section } from "./components/ui/Section";
import { AskPrompt } from "./components/chat/AskPrompt";

const principles = [
  {
    k: "Full-stack",
    title: "End-to-end ownership",
    body: "From SQL schemas and REST APIs to responsive interfaces and Linux deployments, I like to understand and own the whole system.",
  },
  {
    k: "Production-tested",
    title: "Built to hold up",
    body: "Five years across insurance, SaaS and national government portals taught me to care about clarity, security and code the next developer can read.",
  },
  {
    k: "Collaborative",
    title: "Direct communication",
    body: "Honest tradeoffs, realistic timelines and US Eastern time overlap, whether I'm joining your engineering team or shipping a project solo.",
  },
];

const facts = [
  { value: `${site.yearsExperience}+`, label: "years shipping production software" },
  { value: String(governmentProjectCount), label: "systems built for national government" },
  { value: String(projects.length), label: "case studies on this site" },
];

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-fg hover:text-accent">
      {children} <Arrow className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  const [lead, ...rest] = featuredProjects;

  return (
    <>
      {/* Hero */}
      <section className="container-page pt-32 pb-16 md:pt-44 md:pb-24">
        <p className="eyebrow">
          Software developer · {site.location}
        </p>
        <h1 className="mt-6 max-w-[16ch] text-[clamp(2.75rem,7vw,6rem)] font-medium leading-[1.02] tracking-[-0.035em]">
          Brandan Pratt builds reliable software for the web.
        </h1>

        <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7 md:col-start-4">
            <p className="max-w-2xl text-lg leading-relaxed text-fg-muted md:text-xl">
              I&apos;m a full-stack developer building web applications, REST APIs and national digital services for
              teams in The Bahamas and abroad.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/work">
                See my work <Arrow />
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Get in touch
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-fg-subtle">{site.availability}.</p>
          </div>
        </div>

        <dl className="mt-16 grid gap-6 sm:grid-cols-3 md:mt-24 md:gap-8">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse gap-2 border-t border-fg pt-4">
              <dt className="text-sm text-fg-subtle">{f.label}</dt>
              <dd className="font-display text-4xl font-medium tracking-tight text-fg md:text-5xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Selected work */}
      <Section
        id="work"
        eyebrow="Selected work"
        title="Things I've built"
        intro="Recent web applications, internal platforms and data systems."
      >
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {lead && (
            <div className="md:col-span-2">
              <ProjectCard project={lead} index={0} large />
            </div>
          )}
          {rest.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i + 1} />
          ))}
        </div>
        <div className="mt-12">
          <MoreLink href="/work">All projects</MoreLink>
        </div>
      </Section>

      {/* Services */}
      <Section
        id="services"
        eyebrow="Services"
        title="How I can help"
        intro="A web app built from scratch, an API integration, or an experienced developer to help with an existing codebase."
      >
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </Section>

      {/* Approach */}
      <Section
        eyebrow="How I work"
        title="Clean code for real-world systems"
        intro="I care about software that is easy to use, stays fast in production, and is straightforward for the next developer to maintain."
      >
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {principles.map((p, i) => (
            <Reveal key={p.k} delay={i * 0.06} className="border-t border-rule pt-5">
              <p className="eyebrow">
                {String(i + 1).padStart(2, "0")} · {p.k}
              </p>
              <h3 className="mt-5 text-2xl font-medium tracking-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-fg-muted">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Stack */}
      <Section eyebrow="Stack" title="Tools I use day to day">
        <StackList />
      </Section>

      {/* Interactive AI */}
      <Section
        eyebrow="Ask about my work"
        title="Ask my AI assistant"
        intro="It answers questions about my tech stack, past projects and availability."
      >
        <AskPrompt />
      </Section>

      {/* Writing */}
      {posts.length > 0 && (
        <Section eyebrow="Writing" title="Notes on building software">
          <div className="border-b border-rule">
            {posts.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i} />
            ))}
          </div>
          <div className="mt-8">
            <MoreLink href="/blog">All notes</MoreLink>
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}

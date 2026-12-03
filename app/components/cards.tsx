import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/app/data/projects";
import type { Service } from "@/app/data/services";
import { techByCategory } from "@/app/data/techStack";
import { formatDate, type PostMeta } from "@/app/lib/blog";
import { Arrow, ButtonLink } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

const pad = (n: number) => String(n + 1).padStart(2, "0");

export function ServiceCard({ service, index, detailed = false }: { service: Service; index: number; detailed?: boolean }) {
  return (
    <Reveal delay={index * 0.06} className="h-full">
      <article id={service.slug} className="flex h-full scroll-mt-28 flex-col border-t border-fg pt-6">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <p className="eyebrow">
            {pad(index)} · {service.kind === "advise" ? "Advise" : "Build"}
          </p>
          <p className="text-sm text-fg-subtle">{service.timeline}</p>
        </div>
        <h3 className="text-2xl font-medium tracking-tight">{service.name}</h3>
        <p className="mt-3 max-w-xl leading-relaxed text-fg-muted">{service.summary}</p>
        {detailed && (
          <>
            <ul className="mt-6 space-y-2.5">
              {service.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-sm text-fg-muted">
                  <span aria-hidden className="text-fg-subtle">—</span>
                  {o}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-fg-subtle">
              <span className="text-fg-muted">Ideal for:</span> {service.idealFor}
            </p>
          </>
        )}
        <div className="mt-auto flex items-end justify-between gap-4 pt-8">
          <p>
            <span className="eyebrow block">Starting at</span>
            <span className="font-display text-3xl font-medium text-fg">{service.startingAt}</span>
            {service.cadence && <span className="text-fg-subtle">{service.cadence}</span>}
          </p>
          {detailed ? (
            <ButtonLink href={`/contact?service=${service.slug}`} variant="ghost">
              Get started <Arrow />
            </ButtonLink>
          ) : (
            <Link href={`/services#${service.slug}`} className={`group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-fg hover:text-accent`}>
              Details <span className="sr-only">about {service.name}</span>
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </article>
    </Reveal>
  );
}

function ProjectVisual({ project, sizes }: { project: Project; sizes: string }) {
  if (project.images[0]) {
    return (
      <Image
        src={project.images[0]}
        alt={`${project.title} screenshot`}
        fill
        sizes={sizes}
        className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.02]"
      />
    );
  }
  return (
    <div className="absolute inset-0 flex flex-col justify-end gap-1 bg-canvas-2 p-6 text-sm text-fg-muted">
      {project.stack.map((s) => (
        <span key={s}>{s}</span>
      ))}
    </div>
  );
}

export function ProjectCard({ project, index, large = false }: { project: Project; index: number; large?: boolean }) {
  return (
    <Reveal delay={index * 0.06} className="h-full">
      <Link href={`/work/${project.slug}`} className="group flex h-full flex-col">
        <div className={`relative overflow-hidden rounded-sm border border-rule bg-surface ${large ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
          <ProjectVisual project={project} sizes={large ? "(min-width: 1024px) 80vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"} />
        </div>
        <div className="mt-5 grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 border-t border-rule pt-4">
          <span className="eyebrow">{pad(index)}</span>
          <div>
            <h3 className={`font-medium tracking-tight transition-colors group-hover:text-accent ${large ? "text-2xl md:text-3xl" : "text-xl"}`}>
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-fg-subtle">
              {project.category} · {project.client}
              {project.year && ` · ${project.year}`}
            </p>
            <p className="mt-3 line-clamp-2 max-w-2xl text-fg-muted">{project.summary}</p>
          </div>
          <Arrow className="shrink-0 text-fg-subtle transition-all group-hover:translate-x-1 group-hover:text-accent" />
        </div>
      </Link>
    </Reveal>
  );
}

export function PostCard({ post, index }: { post: PostMeta; index: number }) {
  return (
    <Reveal as="article" delay={index * 0.06}>
      <Link href={`/blog/${post.slug}`} className="group grid gap-2 border-t border-rule py-6 md:grid-cols-12 md:items-baseline md:gap-8">
        <p className="text-sm text-fg-subtle md:col-span-3">{formatDate(post.date)}</p>
        <div className="md:col-span-7">
          <h3 className="text-xl font-medium tracking-tight transition-colors group-hover:text-accent md:text-2xl">{post.title}</h3>
          <p className="mt-2 text-fg-muted">{post.description}</p>
        </div>
        <p className="text-sm text-fg-subtle md:col-span-2 md:text-right">{post.readingTime}</p>
      </Link>
    </Reveal>
  );
}

const stackLabels: Record<keyof typeof techByCategory, string> = {
  ai: "AI tooling",
  frontend: "Frontend",
  backend: "Backend",
  data: "Data",
  devops: "DevOps",
};

/** Static, grouped tech list. Replaces the old auto-scrolling logo marquee. */
export function StackList() {
  return (
    <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
      {(Object.keys(techByCategory) as (keyof typeof techByCategory)[]).map((k) => (
        <div key={k} className="border-t border-rule pt-4">
          <dt className="eyebrow mb-3">{stackLabels[k]}</dt>
          {techByCategory[k].map((t) => (
            <dd key={t.slug} className="py-0.5 text-fg">
              {t.name}
            </dd>
          ))}
        </div>
      ))}
    </dl>
  );
}

export function CtaBand({ title = "Have a project you'd like to build?", body }: { title?: string; body?: string }) {
  return (
    <section className="container-page py-20 md:py-28">
      <Reveal className="grid gap-8 border-t border-fg pt-8 md:grid-cols-12">
        <p className="eyebrow md:col-span-3">Contact</p>
        <div className="md:col-span-9">
          <h2 className="max-w-3xl text-4xl font-medium tracking-tight md:text-6xl">{title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
            {body ?? "Tell me what you're working on. I'm happy to talk through architecture, timelines, or how I can help."}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">
              Get in touch <Arrow />
            </ButtonLink>
            <ButtonLink href="/work" variant="ghost">
              See my work
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

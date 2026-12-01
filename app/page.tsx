import Link from "next/link";
import { site } from "./data/site";
import { services } from "./data/services";
import { featuredProjects } from "./data/projects";
import { governmentProjectCount } from "./data/experience";
import { getAllPosts } from "./lib/blog";
import { HeroScene } from "./components/three/HeroScene";
import { CtaBand, PostCard, ProjectCard, ServiceCard, TechMarquee } from "./components/cards";
import { Arrow, ButtonLink } from "./components/ui/Button";
import { Reveal } from "./components/ui/Reveal";
import { Section, Serif } from "./components/ui/Section";
import { AskPrompt } from "./components/chat/AskPrompt";

const principles = [
  {
    k: "01 · Grounded",
    title: "Built for real production",
    body: "From national government portals to client SaaS, I focus on software that stays fast, maintainable, and easy for your team to own.",
  },
  {
    k: "02 · Practical",
    title: "AI where it actually helps",
    body: "No hype or bolted-on chatbots. I use AI to automate real bottlenecks, speed up delivery, and build tools people genuinely enjoy using.",
  },
  {
    k: "03 · Collaborative",
    title: "Direct, human communication",
    body: "You work directly with me from first sketch to launch — clear updates, honest tradeoffs, and full overlap on US Eastern time.",
  },
];

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[94svh] items-center overflow-hidden">
        <HeroScene />
        <div className="container-page relative z-10 pt-28 pb-20">
          <div className="animate-rise">
            <p className="eyebrow mb-7 inline-flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-aqua" aria-hidden />
              {site.location} · {site.availability}
            </p>
          </div>
          <div className="animate-rise [animation-delay:100ms]">
            <h1 className="max-w-5xl text-[clamp(2.5rem,7.2vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-paper">
              Hi, I&apos;m Brandan. <br className="hidden sm:block" />
              I build <Serif>thoughtful</Serif> software &amp; AI.
            </h1>
          </div>
          <div className="animate-rise [animation-delay:200ms]">
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist md:text-xl">
              I&apos;m a software engineer and AI consultant partnering with founders and growing teams across the
              Caribbean and remotely worldwide to turn ideas into fast, reliable web apps, automations, and AI tools.
            </p>
          </div>
          <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:300ms] sm:flex-row">
            <ButtonLink href="/contact">
              Start a conversation <Arrow />
            </ButtonLink>
            <ButtonLink href="/work" variant="ghost">
              Explore my work
            </ButtonLink>
          </div>
          <div className="animate-rise [animation-delay:420ms]">
            <dl className="mt-16 grid max-w-2xl grid-cols-1 gap-6 border-t border-line/70 pt-6 sm:grid-cols-3">
              <div>
                <dd className="text-2xl font-medium text-paper md:text-3xl">{site.yearsExperience}+ years</dd>
                <dt className="mt-1 text-xs text-fog md:text-sm">shipping production software</dt>
              </div>
              <div>
                <dd className="text-2xl font-medium text-paper md:text-3xl">{governmentProjectCount} systems</dd>
                <dt className="mt-1 text-xs text-fog md:text-sm">built for national government</dt>
              </div>
              <div>
                <dd className="text-2xl font-medium text-paper md:text-3xl">US Eastern</dd>
                <dt className="mt-1 text-xs text-fog md:text-sm">Nassau-based, working globally</dt>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <TechMarquee />

      {/* Selected Work */}
      <Section
        id="work"
        eyebrow="Selected work"
        title={
          <>
            Things I&apos;ve <Serif>shipped.</Serif>
          </>
        }
        intro="A few recent projects across AI products, internal tools, and public-sector systems."
      >
        <div className="grid gap-10 md:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <div key={project.slug} className={i === 0 ? "md:col-span-2" : undefined}>
              <ProjectCard project={project} index={i} large={i === 0} />
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Link href="/work" className="group inline-flex items-center gap-2 text-sm font-medium text-signal hover:text-paper">
            View all projects <Arrow className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Section>

      {/* Services */}
      <Section
        id="services"
        eyebrow="Working together"
        title={
          <>
            Advise, build, or <Serif>both.</Serif>
          </>
        }
        intro="Clear packages with transparent starting prices. Every engagement starts with a relaxed 30-minute chat and ends with a fixed quote."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </Section>

      {/* Approach */}
      <Section
        eyebrow="Approach"
        title={
          <>
            Calm engineering, <Serif>practical AI.</Serif>
          </>
        }
        intro="You get senior engineering judgment and fast, AI-assisted delivery without agency layers or unnecessary complexity."
      >
        <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.k} delay={i * 0.08} className="bg-ink-2 p-8 md:p-10">
              <p className="font-mono text-xs uppercase tracking-widest text-signal">{p.k}</p>
              <h3 className="mt-6 text-2xl font-medium text-paper">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-fog">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Interactive AI */}
      <Section
        eyebrow="Ask anything"
        title={
          <>
            Curious how we could <Serif>work together?</Serif>
          </>
        }
        intro="Ask my AI assistant about past projects, pricing, or whether AI makes sense for what you're building."
      >
        <AskPrompt />
      </Section>

      {/* Writing */}
      {posts.length > 0 && (
        <Section
          eyebrow="Insights"
          title={
            <>
              Notes on building <Serif>with AI.</Serif>
            </>
          }
        >
          <div>
            {posts.map((post, i) => (
              <PostCard key={post.slug} post={post} index={i} />
            ))}
          </div>
          <div className="mt-8">
            <Link href="/blog" className="group inline-flex items-center gap-2 text-sm font-medium text-signal hover:text-paper">
              Read all notes <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}

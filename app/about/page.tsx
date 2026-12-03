import type { Metadata } from "next";
import { site } from "../data/site";
import { education, experience } from "../data/experience";
import { CtaBand, StackList } from "../components/cards";
import { Arrow, ButtonLink } from "../components/ui/Button";
import { PageHeader, Section } from "../components/ui/Section";
import { Reveal } from "../components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Brandan Pratt is a Nassau-based full-stack software developer with 5+ years building government, insurance, and SaaS systems.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={<>Software developer, Nassau to anywhere.</>}
        intro={`I'm ${site.name}: a full-stack developer who has spent ${site.yearsExperience}+ years building web applications, APIs, and public-sector systems people rely on every day.`}
      />

      <section className="container-page grid gap-12 pb-12 md:grid-cols-[2fr_1fr]">
        <Reveal className="space-y-6 text-lg leading-relaxed text-fg-muted">
          <p>
            I got my start building and maintaining insurance applications at Bahamas First, then moved to Plato Alpha
            Designs where I worked across the full stack — shipping features on an HR SaaS platform (TriblockHR) and
            managing Linux servers, SSL, and deployments.
          </p>
          <p>
            From there I joined the Ministry of Economic Affairs&apos; Digital Transformation Unit, where I build
            citizen-facing portals, REST API integrations, and SQL-backed internal systems under formal change
            management.
          </p>
          <p>
            Working on national systems taught me what &ldquo;production-grade&rdquo; actually looks like: clean data
            models, thorough testing, clear documentation, and software that works reliably for everyday users.
          </p>
          <p className="text-fg">
            Whether I&apos;m working with a product team or building something from scratch, I care about{" "}
            craft, clarity, and shipping code that lasts.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="panel h-fit rounded-md p-6">
          <dl className="space-y-5">
            <div><dt className="eyebrow">Based in</dt><dd className="mt-1 text-fg">{site.location}</dd></div>
            <div><dt className="eyebrow">Timezone</dt><dd className="mt-1 text-fg">US Eastern (EST/EDT)</dd></div>
            <div><dt className="eyebrow">Working with</dt><dd className="mt-1 text-fg">Startups, SMBs, the public sector</dd></div>
            <div><dt className="eyebrow">Availability</dt><dd className="mt-1 text-fg">{site.availability}</dd></div>
          </dl>
          <ButtonLink href={site.resume} target="_blank" variant="ghost" className="mt-6 w-full">Download résumé <Arrow /></ButtonLink>
        </Reveal>
      </section>

      <Section eyebrow="Experience" title={<>Where I&apos;ve shipped</>}>
        <ol className="relative space-y-12 border-l border-rule pl-8 md:pl-12">
          {experience.map((r, i) => (
            <Reveal as="li" key={r.org} delay={i * 0.06} className="relative">
              <span className="absolute -left-[37px] top-2 h-3 w-3 rounded-full border-2 border-accent bg-canvas md:-left-[53px]" />
              <p className="text-xs text-fg-subtle">{r.start} — {r.end}</p>
              <h3 className="mt-2 text-2xl font-medium text-fg">{r.title}</h3>
              <p className="text-accent">{r.org}{r.unit && ` · ${r.unit}`}</p>
              <ul className="mt-4 max-w-3xl space-y-2 text-fg-subtle">
                {r.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </Reveal>
          ))}
          <Reveal as="li" className="relative">
            <span className="absolute -left-[37px] top-2 h-3 w-3 rounded-full border-2 border-rule bg-canvas md:-left-[53px]" />
            <h3 className="text-xl font-medium text-fg">Education &amp; certification</h3>
            <p className="mt-2 text-fg-subtle">{education.school}: {education.detail}</p>
            <p className="text-fg-subtle">{education.certifications.join(" · ")}</p>
          </Reveal>
        </ol>
      </Section>

      <Section eyebrow="Toolkit" title={<>The stack</>}>
        <StackList />
      </Section>

      <CtaBand title="Let's build something together" />
    </>
  );
}

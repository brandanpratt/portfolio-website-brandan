import Link from "next/link";
import { site } from "@/app/data/site";
import { GitHubIcon, LinkedInIcon, MailIcon, XIcon } from "../ui/Icons";
import { AskLink } from "./AskLink";
import { SectionNav, type NavItem } from "./SectionNav";

const socials = [
  { label: "GitHub", href: site.links.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.links.linkedin, Icon: LinkedInIcon },
  { label: "X (Twitter)", href: site.links.x, Icon: XIcon },
  { label: "Email", href: `mailto:${site.email}`, Icon: MailIcon },
];

export function Intro({ sections }: { sections: readonly NavItem[] }) {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24 lg:[@media(max-height:860px)]:py-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-fg sm:text-5xl">
          <Link href="/">{site.name}</Link>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-fg sm:text-xl">{site.title}</h2>
        <p className="mt-4 max-w-md leading-normal">{site.summary}</p>
        <p className="mt-5 max-w-md border-l-2 border-accent/60 pl-3 text-sm leading-normal text-fg">
          {site.availability}{" "}
          <a href={`mailto:${site.email}`} className="link-accent whitespace-nowrap">
            {site.email}
          </a>
        </p>
        <SectionNav items={sections} />
        <AskLink />
      </div>

      <ul className="ml-1 mt-8 flex items-center" aria-label="Social media">
        {socials.map(({ label, href, Icon }) => (
          <li key={label} className="mr-5 shrink-0 text-xs">
            <a
              href={href}
              {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              className="block text-fg-muted transition-colors hover:text-fg"
              title={label}
            >
              <span className="sr-only">{label}</span>
              <Icon />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}

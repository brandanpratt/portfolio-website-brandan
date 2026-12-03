import Link from "next/link";
import { nav, site } from "@/app/data/site";
import { payments } from "@/app/data/services";
import { Arrow } from "../ui/Button";

const linkClass = "inline-block py-1 text-fg-muted transition-colors hover:text-accent";

export function Footer() {
  return (
    <footer className="border-t border-fg bg-canvas">
      <div className="container-page py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <p className="eyebrow mb-5">Contact</p>
            <Link href="/contact" className="group inline-flex items-end gap-4 font-display text-4xl font-medium tracking-tight text-fg hover:text-accent md:text-6xl">
              Let&apos;s talk
              <Arrow className="mb-2 h-8 w-8 transition-transform group-hover:translate-x-2" />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-fg-muted">
              Based in {site.location}, working remotely with founders and teams anywhere. {payments.summary}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Site</p>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={linkClass}>{n.label}</Link>
                </li>
              ))}
              <li><Link href="/contact" className={linkClass}>Contact</Link></li>
              <li><a href="/feed.xml" className={linkClass}>RSS</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow mb-4">Elsewhere</p>
            <ul>
              <li><a href={site.links.github} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a></li>
              <li><a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a></li>
              <li><a href={site.links.x} target="_blank" rel="noopener noreferrer" className={linkClass}>X / Twitter</a></li>
              <li><a href={`mailto:${site.email}`} className={linkClass}>Email</a></li>
              <li><a href={site.resume} target="_blank" className={linkClass}>Résumé (PDF)</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-rule pt-6 text-sm text-fg-subtle md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. Built with Next.js and Claude.</p>
          <p>Nassau, The Bahamas · 25.04° N, 77.35° W</p>
        </div>
      </div>
    </footer>
  );
}

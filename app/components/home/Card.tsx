import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "../ui/Icons";

/** Wrap a list of Cards so hovering one dims the others on large screens. */
export function CardList({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <ol className={`group/list space-y-12 ${className}`}>{children}</ol>;
}

export function Tags({ items, label }: { items: readonly string[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-2 flex flex-wrap" aria-label={label}>
      {items.map((t) => (
        <li key={t} className="mr-1.5 mt-2">
          <span className="pill">{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** Keeps the last word and the arrow together so the arrow never wraps alone. */
function TitleWithArrow({ title, external }: { title: string; external: boolean }) {
  const i = title.lastIndexOf(" ");
  const head = i === -1 ? "" : title.slice(0, i + 1);
  const tail = i === -1 ? title : title.slice(i + 1);
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <span>
      {head}
      <span className="inline-block">
        {tail}
        <Icon className="ml-1 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none" />
      </span>
    </span>
  );
}

type CardProps = {
  /** Date range, year, or a thumbnail. */
  aside: ReactNode;
  /** Show the aside below the body on mobile (used for thumbnails). */
  asideAfterOnMobile?: boolean;
  title: string;
  subtitle?: ReactNode;
  href?: string;
  /** Accessible suffix for the link, e.g. "(opens in a new tab)". */
  linkLabel?: string;
  children?: ReactNode;
  tags?: readonly string[];
};

export function Card({ aside, asideAfterOnMobile = false, title, subtitle, href, linkLabel, children, tags = [] }: CardProps) {
  const external = !!href && /^https?:/.test(href);
  const titleClass =
    "group/link inline-flex items-baseline text-base font-medium leading-tight text-fg hover:text-accent focus-visible:text-accent lg:group-hover:text-accent";

  const titleInner = (
    <>
      {/* Stretches the link across the whole card on large screens. */}
      <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
      <TitleWithArrow title={title} external={external} />
      {linkLabel && <span className="sr-only"> {linkLabel}</span>}
    </>
  );

  return (
    <li>
      <div className="group relative grid gap-4 pb-1 transition-all motion-reduce:transition-none sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
        <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-surface lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />

        <div
          className={`z-10 sm:col-span-2 ${
            asideAfterOnMobile ? "order-2 sm:order-1 sm:translate-y-1" : "mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-fg-subtle"
          }`}
        >
          {aside}
        </div>

        <div className={`z-10 sm:col-span-6 ${asideAfterOnMobile ? "sm:order-2" : ""}`}>
          <h3 className="font-medium leading-snug text-fg">
            {href ? (
              external ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className={titleClass}>
                  {titleInner}
                </a>
              ) : (
                <Link href={href} className={titleClass}>
                  {titleInner}
                </Link>
              )
            ) : (
              <span className="text-base">{title}</span>
            )}
          </h3>
          {subtitle && <div className="mt-0.5 text-fg-subtle">{subtitle}</div>}
          {children && <div className="mt-2 text-sm leading-normal">{children}</div>}
          <Tags items={tags} label="Technologies used" />
        </div>
      </div>
    </li>
  );
}

/** "View Full Résumé →" style link under a section. */
export function MoreLink({ href, children, external = false }: { href: string; children: string; external?: boolean }) {
  const cls = "group/link inline-flex items-baseline font-semibold leading-tight text-fg hover:text-accent focus-visible:text-accent";
  const inner = <TitleWithArrow title={children} external={external} />;
  return (
    <div className="mt-12">
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {inner}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <Link href={href} className={cls}>
          {inner}
        </Link>
      )}
    </div>
  );
}

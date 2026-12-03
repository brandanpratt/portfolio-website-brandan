import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Swiss section: a top rule, the label in the left column and the heading
 * plus intro in the right, on a 12-column grid from md up.
 */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`container-page scroll-mt-20 py-20 md:py-28 ${className}`}>
      {(eyebrow || title) && (
        <Reveal className="mb-12 grid gap-4 border-t border-fg pt-6 md:mb-16 md:grid-cols-12 md:gap-8">
          {eyebrow && <p className="eyebrow md:col-span-3">{eyebrow}</p>}
          <div className="md:col-span-9">
            {title && <h2 className="max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">{title}</h2>}
            {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">{intro}</p>}
          </div>
        </Reveal>
      )}
      {children}
    </section>
  );
}

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <header className="container-page pt-32 pb-12 md:pt-40">
      <Reveal className="max-w-4xl">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="text-5xl font-medium tracking-tight md:text-7xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-muted md:text-xl">{intro}</p>}
      </Reveal>
    </header>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/app/data/site";
import { ArrowLeft } from "../ui/Icons";

/** Frame for every page other than home: back link, title, intro, content. */
export function SubpageShell({
  title,
  intro,
  back = { href: "/", label: site.name },
  width = "max-w-screen-lg",
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  back?: { href: string; label: string };
  width?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto min-h-screen ${width} px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-24`}>
      <header>
        <Link
          href={back.href}
          className="group/link mb-2 inline-flex items-center font-semibold leading-tight text-accent hover:text-accent-strong"
        >
          <ArrowLeft className="mr-1 transition-transform group-hover/link:-translate-x-2 motion-reduce:transition-none" />
          {back.label}
        </Link>
        <h1 className="text-4xl font-bold tracking-tight text-fg sm:text-5xl">{title}</h1>
        {intro && <div className="mt-4 max-w-2xl leading-relaxed">{intro}</div>}
      </header>
      <main id="content" className="mt-12">
        {children}
      </main>
    </div>
  );
}

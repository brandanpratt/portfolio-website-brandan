"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { track } from "@vercel/analytics";
import { nav } from "@/app/data/site";
import { buttonClass } from "../ui/Button";
import { Monogram } from "../ui/Monogram";

export function Header() {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-rule ${open ? "bg-canvas" : "bg-canvas/90 backdrop-blur-md"}`}>
      <div className="container-page flex h-[var(--header-height)] items-center justify-between gap-6">
        <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="Brandan Pratt, home">
          <Monogram />
          <span className="hidden font-display text-sm font-medium text-fg sm:block">Brandan Pratt</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`py-2 text-sm transition-colors ${
                  active ? "text-fg underline decoration-accent decoration-2 underline-offset-8" : "text-fg-muted hover:text-fg"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            onClick={() => track("book_call_click", { location: "header" })}
            className={buttonClass("primary", "hidden sm:inline-flex")}
          >
            Get in touch
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-[var(--button-radius)] border border-rule bg-surface md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-fg transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-4 bg-fg transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="container-page flex flex-col pb-6 md:hidden">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="border-b border-rule py-4 font-display text-2xl text-fg">
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className={buttonClass("primary", "mt-6")}>
            Get in touch
          </Link>
        </nav>
      )}
    </header>
  );
}

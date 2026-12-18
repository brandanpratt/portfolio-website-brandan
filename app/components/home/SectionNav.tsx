"use client";

import { useEffect, useState } from "react";

export type NavItem = { id: string; label: string };

/**
 * In-page nav for the sticky intro column. The active item is the last
 * section whose top has scrolled past a third of the viewport.
 */
export function SectionNav({ items }: { items: readonly NavItem[] }) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);

    let frame = 0;
    const update = () => {
      const line = window.innerHeight / 3;
      let current: string | undefined = sections[0]?.id;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
      // At the very bottom, highlight the last section even if it's short.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = sections.at(-1)?.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav className="hidden lg:block" aria-label="In-page jump links">
      <ul className="mt-16 w-max [@media(max-height:860px)]:mt-6">
        {items.map((item) => {
          const isActive = active === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center py-3 [@media(max-height:860px)]:py-2"
              >
                <span
                  className={`mr-4 h-px transition-all motion-reduce:transition-none group-hover:w-16 group-hover:bg-fg group-focus-visible:w-16 group-focus-visible:bg-fg ${
                    isActive ? "w-16 bg-fg" : "w-8 bg-fg-subtle"
                  }`}
                />
                <span
                  className={`text-xs font-bold uppercase tracking-widest group-hover:text-fg group-focus-visible:text-fg ${
                    isActive ? "text-fg" : "text-fg-subtle"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

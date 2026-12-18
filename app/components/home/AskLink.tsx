"use client";

import { askBrandan } from "../chat/AskBrandan";
import { ArrowRight } from "../ui/Icons";

/** Opens the AI assistant drawer. */
export function AskLink() {
  return (
    <button
      type="button"
      onClick={() => askBrandan()}
      className="group/link mt-10 inline-flex cursor-pointer items-baseline gap-1 text-sm font-medium text-accent hover:text-accent-strong lg:mt-12 lg:[@media(max-height:860px)]:mt-6"
    >
      Ask my AI assistant about my work
      <ArrowRight className="translate-y-0.5 transition-transform group-hover/link:translate-x-1 motion-reduce:transition-none" />
    </button>
  );
}

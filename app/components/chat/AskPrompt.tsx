"use client";

import { useState } from "react";
import { askBrandan, suggestions } from "./AskBrandan";
import { Reveal } from "../ui/Reveal";
import { buttonClass } from "../ui/Button";

export function AskPrompt() {
  const [value, setValue] = useState("");
  return (
    <Reveal className="panel rounded-md p-5 md:p-8">
      <form
        className="flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          askBrandan(value.trim() || undefined);
          setValue("");
        }}
      >
        <label htmlFor="ask-inline" className="sr-only">Ask a question</label>
        <input
          id="ask-inline"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="e.g. What stack did Brandan use for TriblockHR?"
          className="min-h-12 flex-1 rounded-md border border-rule bg-canvas px-4 text-fg placeholder:text-fg-subtle focus:border-fg focus:outline-none"
        />
        <button type="submit" className={buttonClass("primary", "min-h-12")}>
          Ask
        </button>
      </form>
      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => askBrandan(s)}
            className="min-h-11 cursor-pointer rounded-sm border border-rule px-3 text-left text-sm text-fg-muted transition-colors hover:border-fg hover:text-fg"
          >
            {s}
          </button>
        ))}
      </div>
    </Reveal>
  );
}

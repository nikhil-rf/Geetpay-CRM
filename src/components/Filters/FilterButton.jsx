import React from "react";
import { SlidersHorizontal } from "lucide-react";

/**
 * FilterButton â€” opens a filter panel/dropdown (stub for future implementation).
 * Currently renders a styled accessible button.
 */
export default function FilterButton() {
  return (
    <button
      type="button"
      aria-label="Open filters"
      className={[
        "inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white",
        "px-3 py-1.5 text-[12px] font-medium text-zinc-600",
        "transition-colors hover:border-zinc-300 hover:bg-zinc-50",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1",
        "dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700",
      ].join(" ")}
    >
      <SlidersHorizontal size={13} className="text-zinc-400 dark:text-zinc-500" />
      Filter
    </button>
  );
}

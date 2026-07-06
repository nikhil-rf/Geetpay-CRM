import React from "react";
import PropTypes from "prop-types";

/**
 * CHIP_DEFS defines the display order and labels for filter chips.
 * The `key` maps to the key in deriveFilterCounts().
 */
const CHIP_DEFS = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "followUp", label: "Follow Ups" },
  { key: "docsPending", label: "Docs Pending" },
  { key: "readyHandoff", label: "Ready Handoff" },
  { key: "sentToCredit", label: "Sent To Credit" },
];

/**
 * FilterChips â€” horizontal row of filter chips.
 * The active chip is solid blue; others are ghost/outlined.
 *
 * @param {Object}   counts   - result of deriveFilterCounts()
 * @param {string}   active   - currently active chip key
 * @param {Function} onChange - called with the new chip key
 */
export default function FilterChips({ counts, active, onChange }) {
  return (
    <div
      className="flex flex-wrap items-center gap-1.5"
      role="tablist"
      aria-label="Lead filters"
    >
      {CHIP_DEFS.map(({ key, label }) => {
        const count = counts[key] ?? 0;
        const isActive = active === key;

        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(key)}
            className={[
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-medium transition-colors duration-150",
              "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1",
              isActive
                ? "bg-blue-600 text-white shadow-sm"
                : "border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700",
            ].join(" ")}
          >
            {label}
            <span
              className={[
                "inline-flex min-w-[18px] items-center justify-center rounded-full px-1 py-0.5 text-[10px] font-semibold leading-none",
                isActive
                  ? "bg-white/25 text-white"
                  : "bg-zinc-100 text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400",
              ].join(" ")}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

FilterChips.propTypes = {
  counts: PropTypes.shape({
    all: PropTypes.number,
    new: PropTypes.number,
    followUp: PropTypes.number,
    docsPending: PropTypes.number,
    readyHandoff: PropTypes.number,
    sentToCredit: PropTypes.number,
  }).isRequired,
  active: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

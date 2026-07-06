import React from "react";
import PropTypes from "prop-types";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Pagination â€” "Previous | 1 | 2 | â€¦ | Next" with entry count summary.
 *
 * @param {number}   currentPage  - 1-indexed
 * @param {number}   totalPages
 * @param {number}   totalItems
 * @param {number}   startIndex   - first entry number on current page
 * @param {number}   endIndex     - last entry number on current page
 * @param {Function} onPageChange - called with new 1-indexed page number
 */
export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  startIndex,
  endIndex,
  onPageChange,
}) {
  // Build page number list, inserting ellipsis for large ranges
  function buildPages() {
    const pages = [];
    const delta = 1;

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== "...") {
        // or use "…" if you prefer the single Unicode ellipsis
        pages.push("...");
      }
    }
    return pages;
  }

  const pages = buildPages();

  return (
    <div className="flex items-center justify-between border-t border-zinc-100 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-zinc-800">
      {/* Entry summary */}
      <p className="text-[12px] text-zinc-500 dark:text-zinc-400">
        {totalItems === 0
          ? "No entries"
          : `Showing ${startIndex} to ${endIndex} of ${totalItems} ${totalItems === 1 ? "entry" : "entries"
          }`}
      </p>

      {/* Page controls */}
      <nav
        className="flex items-center gap-1"
        role="navigation"
        aria-label="Pagination"
      >
        {/* Previous */}
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className={[
            "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[12px] font-medium transition-colors",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1",
            currentPage <= 1
              ? "cursor-not-allowed border-zinc-100 text-zinc-300 dark:border-zinc-700 dark:text-zinc-600"
              : "border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-700",
          ].join(" ")}
        >
          <ChevronLeft size={13} />
          Previous
        </button>

        {/* Page numbers */}
        {pages.map((p, idx) =>
          p === "â€¦" ? (
            <span
              key={`ellipsis-${idx}`}
              className="px-1 text-[12px] text-zinc-400"
            >
              â€¦
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={p === currentPage ? "page" : undefined}
              aria-label={`Page ${p}`}
              className={[
                "inline-flex h-7 w-7 items-center justify-center rounded-lg text-[12px] font-medium transition-colors",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1",
                p === currentPage
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-700",
              ].join(" ")}
            >
              {p}
            </button>
          )
        )}

        {/* Next */}
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
          className={[
            "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[12px] font-medium transition-colors",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1",
            currentPage >= totalPages
              ? "cursor-not-allowed border-zinc-100 text-zinc-300 dark:border-zinc-700 dark:text-zinc-600"
              : "border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-700",
          ].join(" ")}
        >
          Next
          <ChevronRight size={13} />
        </button>
      </nav>
    </div>
  );
}

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  totalItems: PropTypes.number.isRequired,
  startIndex: PropTypes.number.isRequired,
  endIndex: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};

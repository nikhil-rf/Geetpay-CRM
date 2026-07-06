import React, { useRef } from "react";
import PropTypes from "prop-types";
import { Search, X } from "lucide-react";

/**
 * SearchBar â€” controlled search input with a clear button.
 *
 * @param {string}   value    - controlled value
 * @param {Function} onChange - called with new string value
 */
export default function SearchBar({ value, onChange }) {
  const inputRef = useRef(null);

  function handleClear() {
    onChange("");
    inputRef.current?.focus();
  }

  return (
    <div className="relative flex items-center">
      <Search
        size={14}
        className="pointer-events-none absolute left-3 text-zinc-400"
        aria-hidden
      />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search leads by name, ID..."
        aria-label="Search leads"
        className={[
          "h-8 w-52 rounded-lg border border-zinc-200 bg-white",
          "pl-8 pr-8 text-[12px] text-zinc-700 placeholder:text-zinc-400",
          "transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100",
          "dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-200 dark:placeholder:text-zinc-500",
          "dark:focus:border-blue-500 dark:focus:ring-blue-900/40",
          "sm:w-60",
        ].join(" ")}
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-2 flex items-center justify-center rounded text-zinc-400 hover:text-zinc-600 focus:outline-none"
        >
          <X size={13} />
        </button>
      )}
    </div>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

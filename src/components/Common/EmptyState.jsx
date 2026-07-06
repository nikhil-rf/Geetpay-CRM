import React from "react";
import PropTypes from "prop-types";
import { Search } from "lucide-react";

/**
 * EmptyState â€” shown when no leads match the active search / filter.
 */
export default function EmptyState({ query, chip }) {
  const isSearch = Boolean(query?.trim());
  const isFilter = chip && chip !== "all";

  let heading = "No leads found";
  let message = "There are no leads to display.";

  if (isSearch && isFilter) {
    heading = "No results";
    message = `No leads match "${query}" in the selected filter.`;
  } else if (isSearch) {
    heading = "No results";
    message = `No leads match "${query}". Try a different name, ID, or mobile number.`;
  } else if (isFilter) {
    heading = "No leads in this category";
    message = "No leads currently match this filter.";
  }

  return (
    <tr>
      <td colSpan={10}>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
            <Search size={22} />
          </span>
          <p className="text-sm font-semibold text-zinc-700">{heading}</p>
          <p className="mt-1 text-xs text-zinc-400">{message}</p>
        </div>
      </td>
    </tr>
  );
}

EmptyState.propTypes = {
  query: PropTypes.string,
  chip: PropTypes.string,
};

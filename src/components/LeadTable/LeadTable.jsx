import React, { useState, useMemo, useCallback } from "react";
import PropTypes from "prop-types";

import TableHeader from "./TableHeader.jsx";
import LeadRow from "./LeadRow.jsx";
import Pagination from "./Pagination.jsx";
import EmptyState from "../Common/EmptyState.jsx";
import FilterChips from "../Filters/FilterChips.jsx";
import SearchBar from "../Filters/SearchBar.jsx";
import FilterButton from "../Filters/FilterButton.jsx";
import { deriveFilterCounts, filterLeads, paginate } from "../../utils/leadStats.js";

const PAGE_SIZE = 4;

/**
 * LeadTable  owns all search / filter / pagination / selection state.
 * Renders the filter bar, table, and pagination footer.
 *
 * @param {Array} leads - raw leads array from getLeads()
 */
export default function LeadTable({ leads }) {
  //  state
  const [activeChip, setActiveChip] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // derived data
  const filterCounts = useMemo(() => deriveFilterCounts(leads), [leads]);

  const filteredLeads = useMemo(
    () => filterLeads(leads, activeChip, searchQuery),
    [leads, activeChip, searchQuery]
  );

  const { pageItems, totalPages, totalItems, currentPage: safePage, startIndex, endIndex } =
    useMemo(
      () => paginate(filteredLeads, currentPage, PAGE_SIZE),
      [filteredLeads, currentPage]
    );

  // Reset to page 1 whenever filter or search changes
  const handleChipChange = useCallback((key) => {
    setActiveChip(key);
    setCurrentPage(1);
  }, []);

  const handleSearchChange = useCallback((q) => {
    setSearchQuery(q);
    setCurrentPage(1);
  }, []);

  //  render 
  return (
    <div className="flex flex-col gap-0">
      {/*  Filter bar  */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
        <FilterChips
          counts={filterCounts}
          active={activeChip}
          onChange={handleChipChange}
        />
        <div className="flex items-center gap-2">
          <SearchBar value={searchQuery} onChange={handleSearchChange} />
          <FilterButton />
        </div>
      </div>

      {/*  Table container  */}
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <table
          className="min-w-full border-collapse text-left"
          aria-label="Leads table"
        >
          <TableHeader />
          <tbody>
            {pageItems.length === 0 ? (
              <EmptyState query={searchQuery} chip={activeChip} />
            ) : (
              pageItems.map((lead) => (
                <LeadRow
                  key={lead.leadId}
                  lead={lead}
                />
              ))
            )}
          </tbody>
        </table>

        {/* Pagination footer  */}
        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          totalItems={totalItems}
          startIndex={startIndex}
          endIndex={endIndex}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}

LeadTable.propTypes = {
  leads: PropTypes.arrayOf(PropTypes.object).isRequired,
};

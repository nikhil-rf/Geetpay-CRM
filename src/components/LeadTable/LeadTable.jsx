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
 * LeadTable â€” owns all search / filter / pagination / selection state.
 * Renders the filter bar, table, and pagination footer.
 *
 * @param {Array} leads - raw leads array from getLeads()
 */
export default function LeadTable({ leads }) {
  // â”€â”€ state â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const [activeChip, setActiveChip] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState(new Set());

  // â”€â”€ derived data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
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
    setSelectedIds(new Set());
  }, []);

  const handleSearchChange = useCallback((q) => {
    setSearchQuery(q);
    setCurrentPage(1);
    setSelectedIds(new Set());
  }, []);

  // â”€â”€ selection â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const pageIds = useMemo(
    () => new Set(pageItems.map((l) => l.leadId)),
    [pageItems]
  );

  const allChecked =
    pageItems.length > 0 && pageItems.every((l) => selectedIds.has(l.leadId));

  const indeterminate =
    !allChecked && pageItems.some((l) => selectedIds.has(l.leadId));

  const handleCheckAll = useCallback(
    (checked) => {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        if (checked) {
          pageIds.forEach((id) => next.add(id));
        } else {
          pageIds.forEach((id) => next.delete(id));
        }
        return next;
      });
    },
    [pageIds]
  );

  const handleCheck = useCallback((leadId, checked) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) {
        next.add(leadId);
      } else {
        next.delete(leadId);
      }
      return next;
    });
  }, []);

  // â”€â”€ render â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  return (
    <div className="flex flex-col gap-0">
      {/* â”€â”€ Filter bar â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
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

      {/* â”€â”€ Table container â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
        <table
          className="min-w-full border-collapse text-left"
          aria-label="Leads table"
        >
          <TableHeader
            allChecked={allChecked}
            indeterminate={indeterminate}
            onCheckAll={handleCheckAll}
          />
          <tbody>
            {pageItems.length === 0 ? (
              <EmptyState query={searchQuery} chip={activeChip} />
            ) : (
              pageItems.map((lead) => (
                <LeadRow
                  key={lead.leadId}
                  lead={lead}
                  checked={selectedIds.has(lead.leadId)}
                  onCheck={handleCheck}
                />
              ))
            )}
          </tbody>
        </table>

        {/* â”€â”€ Pagination footer â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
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

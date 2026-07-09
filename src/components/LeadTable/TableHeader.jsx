import React from "react";
import PropTypes from "prop-types";
import { ArrowUpDown } from "lucide-react";

/** Column definitions for the leads table. */
const COLUMNS = [
  { key: "lead", label: "Lead", sortable: true },
  { key: "customer", label: "Customer", sortable: true },
  { key: "loan", label: "Loan", sortable: true },
  { key: "nextAction", label: "Next Action", sortable: true },
  { key: "sla", label: "SLA", sortable: true },
  { key: "docs", label: "Docs", sortable: true },
  { key: "owner", label: "Owner", sortable: true },
  { key: "actions", label: "Actions", sortable: false },
];

/**
 * TableHeader sticky `<thead>` with sortable column headers and a master checkbox.
 *
 * @param {boolean}  allChecked      - whether every visible row is selected
 * @param {boolean}  indeterminate   - some (not all) rows selected
 * @param {Function} onCheckAll      - toggle master checkbox
 */
export default function TableHeader() {
  return (
    <thead className="sticky top-0 z-10 bg-white dark:bg-zinc-800">
      <tr className="border-b border-zinc-200 dark:border-zinc-700">
        {COLUMNS.map((col) => (
          <th
            key={col.key}
            scope="col"
            className="whitespace-nowrap px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400"
          >
            <span className="inline-flex items-center gap-1">
              {col.label}
              {col.sortable && (
                <ArrowUpDown
                  size={11}
                  className="text-zinc-300"
                  aria-hidden
                />
              )}
            </span>
          </th>
        ))}
      </tr>
    </thead>
  );
}

TableHeader.propTypes = {};

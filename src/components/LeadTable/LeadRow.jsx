import React, { memo } from "react";
import PropTypes from "prop-types";
import { Eye, Phone, FileUp, Trash2 } from "lucide-react";

import Badge from "../Common/Badge.jsx";
import StatusChip from "../Common/StatusChip.jsx";
import Avatar from "../Common/Avatar.jsx";
import IconButton from "../Common/IconButton.jsx";
import {
  formatCurrency,
  formatDateTime,
  shortLoanType,
  derivePriority,
} from "../../utils/leadStats.js";

// ---------------------------------------------------------------------------
// Derived helpers
// ---------------------------------------------------------------------------

function slaBadge(slaStatus) {
  if (!slaStatus) return <Badge variant="gray">Unknown</Badge>;
  const lower = slaStatus.toLowerCase();
  if (lower === "breached")
    return <Badge variant="red">Breached</Badge>;
  if (lower.includes("track"))
    return <Badge variant="green">On Track</Badge>;
  return <Badge variant="amber">{slaStatus}</Badge>;
}

function priorityChip(priority) {
  const map = { HIGH: "red", MEDIUM: "orange", LOW: "gray" };
  return (
    <StatusChip variant={map[priority] ?? "gray"}>{priority}</StatusChip>
  );
}

function ownerBadge(assignedTo) {
  if (!assignedTo || assignedTo === "Unassigned") {
    return <Badge variant="blue">New</Badge>;
  }
  return null;
}

// ---------------------------------------------------------------------------
// LeadRow
// ---------------------------------------------------------------------------

/**
 * LeadRow â€” renders one `<tr>` for a single lead.
 *
 * @param {Object}   lead      - raw lead object from leads.json
 * @param {boolean}  checked   - whether this row's checkbox is ticked
 * @param {Function} onCheck   - called with (leadId, boolean)
 */
function LeadRow({ lead, checked, onCheck }) {
  const {
    leadId,
    createdAt,
    customer,
    source,
    loan,
    nextAction,
    sla,
    documents,
    owner,
    actions: rowActions = {},
  } = lead;

  const priority = derivePriority(lead);
  const dueDate = nextAction?.dueDate;
  const isSlaBreached = sla?.status?.toLowerCase() === "breached";

  return (
    <tr
      className={[
        "group border-b border-zinc-100 transition-colors dark:border-zinc-700",
        "hover:bg-blue-50/40 dark:hover:bg-blue-900/20",
        checked ? "bg-blue-50/60 dark:bg-blue-900/30" : "bg-white dark:bg-zinc-800",
      ].join(" ")}
    >
      {/* Checkbox */}
      <td className="w-10 px-3 py-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onCheck(leadId, e.target.checked)}
          aria-label={`Select lead ${leadId}`}
          className="h-3.5 w-3.5 cursor-pointer rounded border-zinc-300 accent-blue-600"
        />
      </td>

      {/* Lead ID + Created */}
      <td className="min-w-[150px] px-3 py-3 align-top">
        <a
          href={`#lead-${leadId}`}
          className="block text-[12px] font-semibold text-blue-600 hover:underline focus:outline-none focus-visible:underline dark:text-blue-400"
          aria-label={`Open lead ${leadId}`}
        >
          {leadId}
        </a>
        <span className="mt-0.5 block text-[11px] text-zinc-400 dark:text-zinc-500">
          Created {formatDateTime(createdAt)}
        </span>
      </td>

      {/* Customer */}
      <td className="min-w-[160px] px-3 py-3 align-top">
        <div className="flex items-start gap-2">
          <Avatar name={customer?.name ?? "?"} size={28} className="mt-0.5 shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold text-zinc-800 dark:text-zinc-100">
              {customer?.name ?? "â€”"}
            </p>
            {customer?.mobile && (
              <p className="mt-0.5 flex items-center gap-0.5 text-[11px] text-zinc-400 dark:text-zinc-500">
                <Phone size={10} className="shrink-0" />
                {customer.mobile}
              </p>
            )}
            {customer?.email && (
              <p className="mt-0.5 truncate text-[11px] text-zinc-400 dark:text-zinc-500">
                @ {customer.email.split("@")[0]}
              </p>
            )}
          </div>
        </div>
      </td>

      {/* Source */}
      <td className="min-w-[100px] px-3 py-3 align-top">
        <p className="text-[12px] text-zinc-700 dark:text-zinc-300">
          {source?.name?.toLowerCase() ?? "â€”"}
        </p>
        {source?.medium && (
          <p className="mt-0.5 text-[11px] text-zinc-400 dark:text-zinc-500">
            {source.medium}
          </p>
        )}
        {source?.campaign && (
          <p className="text-[10px] text-zinc-300 dark:text-zinc-600">
            Source status: {source.campaign.toLowerCase()}
          </p>
        )}
      </td>

      {/* Loan */}
      <td className="min-w-[120px] px-3 py-3 align-top">
        <p className="text-[12px] font-semibold text-zinc-800 dark:text-zinc-100">
          {formatCurrency(loan?.loanAmount)}
        </p>
        <p className="mt-0.5 text-[11px] text-zinc-400 dark:text-zinc-500">
          {shortLoanType(loan?.loanType)}
        </p>
        <div className="mt-1.5">{priorityChip(priority)}</div>
      </td>

      {/* Next Action */}
      <td className="min-w-[180px] px-3 py-3 align-top">
        <p className="text-[12px] font-semibold text-zinc-800 dark:text-zinc-100">
          {nextAction?.title ?? "â€”"}
        </p>
        {nextAction?.description && (
          <p className="mt-0.5 text-[11px] text-zinc-400 dark:text-zinc-500">
            {nextAction.description}
          </p>
        )}
        {dueDate && (
          <p
            className={`mt-0.5 text-[11px] font-medium ${
              isSlaBreached ? "text-red-500 dark:text-red-400" : "text-zinc-500 dark:text-zinc-400"
            }`}
          >
            Due: {formatDateTime(dueDate)}
          </p>
        )}
      </td>

      {/* SLA */}
      <td className="min-w-[90px] px-3 py-3 align-top">
        {slaBadge(sla?.status)}
      </td>

      {/* Docs */}
      <td className="min-w-[110px] px-3 py-3 align-top">
        <p className="text-[12px] text-zinc-700 dark:text-zinc-300">
          {documents?.uploaded ?? 0}/{documents?.totalRequired ?? 0}{" "}
          <span className="text-zinc-400 dark:text-zinc-500">{documents?.status}</span>
        </p>
        {documents?.pending > 0 && (
          <p className="mt-0.5 text-[11px] text-zinc-400 dark:text-zinc-500">
            {documents.pending} pending
          </p>
        )}
        <p className="mt-0.5 text-[11px] text-zinc-400 dark:text-zinc-500">Not started</p>
      </td>

      {/* Owner */}
      <td className="min-w-[130px] px-3 py-3 align-top">
        <p className="text-[12px] font-medium text-zinc-700 dark:text-zinc-300">
          {owner?.assignedTo ?? "â€”"}
        </p>
        {owner?.queue && (
          <p className="mt-0.5 text-[11px] text-zinc-400 dark:text-zinc-500">{owner.queue}</p>
        )}
        <div className="mt-1">{ownerBadge(owner?.assignedTo)}</div>
      </td>

      {/* Actions */}
      <td className="px-3 py-3 align-top">
        <div className="flex items-center gap-0.5">
          {rowActions.view !== false && (
            <IconButton
              ariaLabel={`View lead ${leadId}`}
              variant="default"
            >
              <Eye size={14} />
            </IconButton>
          )}
          {rowActions.call !== false && (
            <IconButton
              ariaLabel={`Call customer for lead ${leadId}`}
              variant="default"
            >
              <Phone size={14} />
            </IconButton>
          )}
          {rowActions.uploadDocument !== false && (
            <IconButton
              ariaLabel={`Upload document for lead ${leadId}`}
              variant="default"
            >
              <FileUp size={14} />
            </IconButton>
          )}
          {rowActions.delete !== false && (
            <IconButton
              ariaLabel={`Delete lead ${leadId}`}
              variant="danger"
            >
              <Trash2 size={14} />
            </IconButton>
          )}
        </div>
      </td>
    </tr>
  );
}

LeadRow.propTypes = {
  lead: PropTypes.shape({
    leadId: PropTypes.string.isRequired,
    createdAt: PropTypes.string,
    customer: PropTypes.object,
    source: PropTypes.object,
    loan: PropTypes.object,
    nextAction: PropTypes.object,
    sla: PropTypes.object,
    documents: PropTypes.object,
    owner: PropTypes.object,
    actions: PropTypes.object,
  }).isRequired,
  checked: PropTypes.bool.isRequired,
  onCheck: PropTypes.func.isRequired,
};

export default memo(LeadRow);

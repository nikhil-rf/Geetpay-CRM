import React, { memo } from "react";
import PropTypes from "prop-types";
import { Eye, Phone, FileUp, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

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

const updateLeadStatus = async (leadId, status) => {
  // Call your API
  await axios.patch(`/api/leads/${leadId}`, { status });

  // Update local state
  setLeads((prev) =>
    prev.map((lead) =>
      lead.id === leadId ? { ...lead, status } : lead
    )
  );
};

// ---------------------------------------------------------------------------
// LeadRow
// ---------------------------------------------------------------------------

/**
 * LeadRow  renders one `<tr>` for a single lead.
 *
 * @param {Object}   lead      - raw lead object from leads.json
 * @param {boolean}  checked   - whether this row's checkbox is ticked
 * @param {Function} onCheck   - called with (leadId, boolean)
 */
function LeadRow({ lead }) {
  const navigate = useNavigate();
  const {
    leadId,
    createdAt,
    customer,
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
        "bg-white dark:bg-zinc-800",
      ].join(" ")}
    >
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
              {customer?.name ?? "—"}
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
          {nextAction?.title ?? "—"}
        </p>
        {nextAction?.description && (
          <p className="mt-0.5 text-[11px] text-zinc-400 dark:text-zinc-500">
            {nextAction.description}
          </p>
        )}
        {dueDate && (
          <p
            className={`mt-0.5 text-[11px] font-medium ${isSlaBreached ? "text-red-500 dark:text-red-400" : "text-zinc-500 dark:text-zinc-400"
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

      {/* Status */}
      <td className="min-w-[80px] px-3 py-3 align-top">
        <select
          value={lead.status}
          onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
          className={` cursor-pointer rounded-full border px-1 py-1.5 text-xs font-semibold outline-none transition-all
      ${lead.status === "new"
              ? "border-sky-200 bg-sky-50 text-sky-700"
              : lead.status === "contacted"
                ? "border-blue-200 bg-blue-50 text-blue-700"
                : lead.status === "follow_up"
                  ? "border-yellow-200 bg-yellow-50 text-yellow-700"
                  : lead.status === "documents_pending"
                    ? "border-orange-200 bg-orange-50 text-orange-700"
                    : lead.status === "under_review"
                      ? "border-purple-200 bg-purple-50 text-purple-700"
                      : lead.status === "approved"
                        ? "border-green-200 bg-green-50 text-green-700"
                        : lead.status === "rejected"
                          ? "border-red-200 bg-red-50 text-red-700"
                          : lead.status === "disbursed"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-zinc-200 bg-zinc-50 text-zinc-600"
            }
      dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200`}
        >
          <option value="new">🟢 New Lead</option>
          <option value="contacted">📞 Contacted</option>
          <option value="follow_up">🔄 Follow Up</option>
          <option value="documents_pending">📄 Docs Pending</option>
          <option value="under_review">🔍 Under Review</option>
          <option value="approved">✅ Approved</option>
          <option value="rejected">❌ Rejected</option>
          <option value="disbursed">💰 Disbursed</option>
          <option value="closed">✔ Closed</option>
        </select>
      </td>

      {/* Actions */}
      <td className="px-3 py-3 align-top">
        <div className="flex items-center gap-0.5">
          {rowActions.view !== false && (
            <IconButton
              ariaLabel={`View lead ${leadId}`}
              variant="default"
              onClick={() => navigate(`/leads/${leadId}`)}
            >
              <Eye size={14} />
            </IconButton>
          )}
          {rowActions.uploadDocument !== false && (
            <IconButton
              ariaLabel={`View document of lead ${leadId}`}
              variant="default"
            >
              <FileUp size={14} />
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
    loan: PropTypes.object,
    nextAction: PropTypes.object,
    sla: PropTypes.object,
    documents: PropTypes.object,
    owner: PropTypes.object,
    actions: PropTypes.object,
  }).isRequired,
};

export default memo(LeadRow);

import React from "react";
import PropTypes from "prop-types";
import {
  AlertTriangle,
  FileText,
  Phone,
  UserCheck,
  ChevronRight,
} from "lucide-react";

/**
 * Maps each attention item to an icon and colour.
 */
const ITEM_CONFIG = [
  {
    key: "slaBreached",
    label: "SLA Breached",
    icon: AlertTriangle,
    iconClass: "text-red-500",
  },
  {
    key: "missingDocuments",
    label: "Missing Documents",
    icon: FileText,
    iconClass: "text-orange-500",
  },
  {
    key: "followUpsDue",
    label: "Follow-ups Due",
    icon: Phone,
    iconClass: "text-emerald-500",
  },
  {
    key: "assignedToday",
    label: "Assigned Today",
    icon: UserCheck,
    iconClass: "text-zinc-500",
  },
];

/**
 * AttentionCard â€” "REQUIRES IMMEDIATE ATTENTION" centre card.
 *
 * @param {Object} attention - result of getRequiresAttention()
 */
export default function AttentionCard({ attention }) {
  return (
    <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
      {/* Header */}
      <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-red-500">
        Requires Immediate Attention
      </p>

      {/* Items */}
      <div className="flex flex-col gap-1">
        {ITEM_CONFIG.map(({ key, label, icon: Icon, iconClass }) => {
          const count = attention[key] ?? 0;
          return (
            <button
              key={key}
              type="button"
              className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 dark:hover:bg-zinc-700"
              aria-label={`${label}: ${count}`}
            >
              <Icon size={15} className={`shrink-0 ${iconClass}`} />
              <span className="flex-1 text-[13px] text-zinc-700 dark:text-zinc-300">{label}</span>
              <span className="min-w-[20px] text-right text-[13px] font-semibold text-zinc-800 dark:text-zinc-100">
                {count}
              </span>
              <ChevronRight size={14} className="text-zinc-400 dark:text-zinc-600" />
            </button>
          );
        })}
      </div>

      {/* Footer link */}
      <div className="mt-auto pt-4">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-1 text-[12px] font-semibold text-red-500 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300 rounded"
        >
          View All Alerts
          <ChevronRight size={13} />
        </button>
      </div>
    </div>
  );
}

AttentionCard.propTypes = {
  attention: PropTypes.shape({
    slaBreached: PropTypes.number,
    missingDocuments: PropTypes.number,
    followUpsDue: PropTypes.number,
    assignedToday: PropTypes.number,
  }).isRequired,
};

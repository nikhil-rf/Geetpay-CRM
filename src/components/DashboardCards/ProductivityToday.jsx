import React from "react";
import PropTypes from "prop-types";
import {
  Phone,
  Wifi,
  Clock,
  TrendingUp,
  Calendar,
  ChevronRight,
} from "lucide-react";

/**
 * One row in the Productivity Today card.
 */
function ProdRow({ icon: Icon, iconClass, label, value }) {
  return (
    <button
      type="button"
      className="flex items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 w-full dark:hover:bg-zinc-700"
      aria-label={`${label}: ${value}`}
    >
      <Icon size={14} className={`shrink-0 ${iconClass}`} />
      <span className="flex-1 text-[12px] text-zinc-600 dark:text-zinc-400">{label}</span>
      <span className="text-[13px] font-bold text-zinc-800 dark:text-zinc-100">{value}</span>
      <ChevronRight size={13} className="text-zinc-300 dark:text-zinc-600" />
    </button>
  );
}

ProdRow.propTypes = {
  icon: PropTypes.elementType.isRequired,
  iconClass: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

/**
 * ProductivityToday â€” "YOUR PRODUCTIVITY TODAY" right card.
 *
 * @param {Object} today - result of getProductivityToday()
 */
export default function ProductivityToday({ today }) {
  const {
    callsMade,
    connected,
    averageCallTime,
    conversions,
    followUpsScheduled,
  } = today;

  const rows = [
    {
      icon: Phone,
      iconClass: "text-emerald-500",
      label: "Calls Made",
      value: callsMade,
    },
    {
      icon: Wifi,
      iconClass: "text-blue-500",
      label: "Connected",
      value: connected,
    },
    {
      icon: Clock,
      iconClass: "text-zinc-400",
      label: "Avg. Call Time",
      value: averageCallTime,
    },
    {
      icon: TrendingUp,
      iconClass: "text-orange-400",
      label: "Conversions",
      value: conversions,
    },
    {
      icon: Calendar,
      iconClass: "text-violet-400",
      label: "Follow-ups Scheduled",
      value: followUpsScheduled,
    },
  ];

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
      {/* Header */}
      <p className="mb-3 text-[11px] font-bold uppercase tracking-widest text-blue-600">
        Your Productivity Today
      </p>

      {/* Rows */}
      <div className="flex flex-col gap-0.5">
        {rows.map((r) => (
          <ProdRow key={r.label} {...r} />
        ))}
      </div>

      {/* Footer link */}
      <div className="mt-auto pt-3">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-1 text-[12px] font-semibold text-blue-500 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 rounded"
        >
          View Full Report
          <ChevronRight size={13} />
        </button>
      </div>
    </div>
  );
}

ProductivityToday.propTypes = {
  today: PropTypes.shape({
    callsMade: PropTypes.number,
    connected: PropTypes.number,
    averageCallTime: PropTypes.string,
    conversions: PropTypes.number,
    followUpsScheduled: PropTypes.number,
  }).isRequired,
};

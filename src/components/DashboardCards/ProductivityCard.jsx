import React from "react";
import PropTypes from "prop-types";
import { Phone, Wifi, Clock, TrendingUp } from "lucide-react";

/**
 * MetricTile â€” one of the 4 small stat tiles inside ProductivityCard.
 */
function MetricTile({ label, value, sub, icon: Icon, iconColor }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-zinc-100 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <div className="flex items-center gap-1.5">
        {Icon && <Icon size={13} className={iconColor ?? "text-zinc-400"} />}
        <span className="text-[11px] font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
          {label}
        </span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">{value}</span>
        {sub && (
          <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400">
            {sub}
          </span>
        )}
      </div>
    </div>
  );
}

MetricTile.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  sub: PropTypes.string,
  icon: PropTypes.elementType,
  iconColor: PropTypes.string,
};

/**
 * ProductivityCard â€” "Productivity Pulse" card with 4 metric tiles.
 *
 * @param {Object} pulse - result of getProductivityPulse()
 */
export default function ProductivityCard({ pulse }) {
  const {
    callsMade,
    connected,
    connectedPercentage,
    averageCallTime,
    conversions,
    conversionPercentage,
  } = pulse;

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-200 bg-zinc-50 p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800">
      {/* Header */}
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-zinc-700 dark:text-zinc-200">
          Productivity Pulse
        </span>
        <span className="rounded-full bg-zinc-200 px-2 py-0.5 text-[11px] font-medium text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400">
          Today
        </span>
      </div>

      {/* 2Ã—2 tile grid */}
      <div className="grid grid-cols-2 gap-3">
        <MetricTile
          label="Calls Made"
          value={callsMade}
          icon={Phone}
          iconColor="text-blue-400"
        />
        <MetricTile
          label="Connected"
          value={connected}
          sub={`${connectedPercentage}%`}
          icon={Wifi}
          iconColor="text-emerald-400"
        />
        <MetricTile
          label="Avg Call Time"
          value={averageCallTime}
          icon={Clock}
          iconColor="text-violet-400"
        />
        <MetricTile
          label="Conversions"
          value={conversions}
          sub={`${conversionPercentage}%`}
          icon={TrendingUp}
          iconColor="text-orange-400"
        />
      </div>
    </div>
  );
}

ProductivityCard.propTypes = {
  pulse: PropTypes.shape({
    callsMade: PropTypes.number,
    connected: PropTypes.number,
    connectedPercentage: PropTypes.number,
    averageCallTime: PropTypes.string,
    conversions: PropTypes.number,
    conversionPercentage: PropTypes.number,
  }).isRequired,
};

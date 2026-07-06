import React from "react";
import PropTypes from "prop-types";

/**
 * StatusChip â€” slightly larger than Badge, used for SLA and loan priority labels
 * displayed inside table cells.
 *
 * Variants match Badge for consistency.
 */
const VARIANT_CLASSES = {
  red: "bg-red-100 text-red-700",
  green: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  blue: "bg-blue-100 text-blue-700",
  gray: "bg-zinc-100 text-zinc-600",
  orange: "bg-orange-100 text-orange-700",
  indigo: "bg-indigo-100 text-indigo-700",
};

export default function StatusChip({ children, variant = "gray", className = "" }) {
  const base =
    "inline-flex items-center rounded px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide leading-none";
  return (
    <span
      className={`${base} ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.gray} ${className}`}
    >
      {children}
    </span>
  );
}

StatusChip.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf([
    "red",
    "green",
    "amber",
    "blue",
    "gray",
    "orange",
    "indigo",
  ]),
  className: PropTypes.string,
};

import React from "react";
import PropTypes from "prop-types";

/**
 * Badge â€” a small colored pill.
 *
 * Variants:
 *  red    â†’ SLA Breached, urgent
 *  green  â†’ On Track, success
 *  amber  â†’ Warning
 *  blue   â†’ Info, New
 *  gray   â†’ Neutral / default
 *  indigo â†’ Priority HIGH
 *  orange â†’ Priority MEDIUM
 */
const VARIANT_CLASSES = {
  red: "bg-red-50 text-red-600 border border-red-200",
  green: "bg-emerald-50 text-emerald-600 border border-emerald-200",
  amber: "bg-amber-50 text-amber-600 border border-amber-200",
  blue: "bg-blue-50 text-blue-600 border border-blue-200",
  gray: "bg-zinc-100 text-zinc-500 border border-zinc-200",
  indigo: "bg-indigo-50 text-indigo-600 border border-indigo-200",
  orange: "bg-orange-50 text-orange-600 border border-orange-200",
};

export default function Badge({ children, variant = "gray", className = "" }) {
  const base =
    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold leading-none";
  return (
    <span
      className={`${base} ${VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.gray} ${className}`}
    >
      {children}
    </span>
  );
}

Badge.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf([
    "red",
    "green",
    "amber",
    "blue",
    "gray",
    "indigo",
    "orange",
  ]),
  className: PropTypes.string,
};

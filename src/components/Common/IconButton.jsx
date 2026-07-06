import React from "react";
import PropTypes from "prop-types";

/**
 * IconButton â€” an accessible icon-only button with a hover ring.
 * Always pass an `aria-label` for screen-reader support.
 */
export default function IconButton({
  children,
  ariaLabel,
  onClick,
  title,
  variant = "default",
  className = "",
  disabled = false,
}) {
  const VARIANT_CLASSES = {
    default:
      "text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 focus-visible:ring-zinc-300",
    danger:
      "text-zinc-400 hover:text-red-500 hover:bg-red-50 focus-visible:ring-red-300",
    primary:
      "text-blue-500 hover:text-blue-700 hover:bg-blue-50 focus-visible:ring-blue-300",
  };

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      title={title ?? ariaLabel}
      onClick={onClick}
      disabled={disabled}
      className={[
        "inline-flex items-center justify-center rounded-md p-1.5",
        "transition-colors duration-150",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
        "disabled:opacity-40 disabled:cursor-not-allowed",
        VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default,
        className,
      ].join(" ")}
    >
      {children}
    </button>
  );
}

IconButton.propTypes = {
  children: PropTypes.node.isRequired,
  ariaLabel: PropTypes.string.isRequired,
  onClick: PropTypes.func,
  title: PropTypes.string,
  variant: PropTypes.oneOf(["default", "danger", "primary"]),
  className: PropTypes.string,
  disabled: PropTypes.bool,
};

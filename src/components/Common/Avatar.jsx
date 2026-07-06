import React, { useMemo } from "react";
import PropTypes from "prop-types";
import { getInitials, nameToHue } from "../../utils/leadStats";

/**
 * Avatar â€” displays 2-letter initials inside a circle.
 * The background colour is deterministically derived from the name
 * so the same person always gets the same colour.
 *
 * @param {string} name  - Full name or identifier
 * @param {number} size  - Diameter in px (default 32)
 */
export default function Avatar({ name, size = 32, className = "" }) {
  const initials = useMemo(() => getInitials(name), [name]);

  const hue = useMemo(() => nameToHue(name), [name]);

  const style = {
    width: size,
    height: size,
    minWidth: size,
    backgroundColor: `hsl(${hue}, 55%, 88%)`,
    color: `hsl(${hue}, 50%, 38%)`,
    fontSize: size * 0.38,
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-semibold select-none ${className}`}
      style={style}
      aria-label={name}
      title={name}
    >
      {initials}
    </span>
  );
}

Avatar.propTypes = {
  name: PropTypes.string.isRequired,
  size: PropTypes.number,
  className: PropTypes.string,
};

import React from 'react';

/**
 * 60fps cursor-tracked radial spotlight container.
 * Uses direct CSS custom properties (--mx, --my) with zero React re-renders.
 */
export default function SpotlightCard({
  as = 'div',
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.14)',
  children,
  onMouseMove,
  style,
  ...props
}) {
  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    if (onMouseMove) onMouseMove(e);
  };

  return React.createElement(
    as,
    {
      className: `spotlight-card ${className}`.trim(),
      onMouseMove: handleMouseMove,
      style: { '--spotlight-color': spotlightColor, ...style },
      ...props,
    },
    children
  );
}

import React from 'react';
import './HeadingBadge.scss';

/**
 * HeadingBadge
 * @param {string} label - The badge text
 * @param {'dark' | 'light'} theme - 'dark' for dark backgrounds (Banner), 'light' for white/gray sections
 * @param {'left' | 'center'} align - Text alignment
 */
export default function HeadingBadge({ label, theme = 'light', align = 'left' }) {
  return (
    <div className={`heading-badge heading-badge--${theme} heading-badge--${align}`}>
      <span className="heading-badge__dot"></span>
      <span className="heading-badge__text">{label}</span>
    </div>
  );
}

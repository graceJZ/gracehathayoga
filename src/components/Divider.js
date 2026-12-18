import React from 'react';
import './Divider.css';

// A sun and a crescent moon on a hairline: the brand's Ha + Tha motif.
const Divider = ({ className = '' }) => (
  <div className={`divider ${className}`} aria-hidden="true">
    <span className="divider-line" />
    <svg width="44" height="18" viewBox="0 0 44 18">
      <circle cx="11" cy="9" r="7" fill="var(--sun)" />
      <path d="M33 2a7 7 0 1 0 0 14a5.6 5.6 0 1 1 0-14z" fill="var(--moon)" />
    </svg>
    <span className="divider-line" />
  </div>
);

export default Divider;

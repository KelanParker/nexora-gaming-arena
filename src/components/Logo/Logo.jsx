import { useId } from 'react';
import { brand } from '../../config/site';
import './Logo.css';

/*
 * TEMPORARY brand mark: a geometric italic "N" plus a text wordmark.
 * Replace the body of LogoMark (and the wordmark if needed) with the official SVG when it exists;
 * every usage goes through these two components.
 */
export function LogoMark({ className, ...props }) {
  const id = useId();
  return (
    <svg className={className} viewBox="0 0 48 40" fill="none" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="40" x2="48" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7a1ff0" />
          <stop offset="1" stopColor="#c94dff" />
        </linearGradient>
        <linearGradient id={`${id}d`} x1="10" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f1e4ff" />
          <stop offset=".55" stopColor="#c77dff" />
          <stop offset="1" stopColor="#8f2cf5" />
        </linearGradient>
      </defs>
      {/* stems lean forward; the diagonal is a brighter blade cut between them */}
      <path d="M3 38h8l8-36h-8z" fill={`url(#${id}s)`} />
      <path d="M29 38h8l8-36h-8z" fill={`url(#${id}s)`} />
      <path d="M11 2h7.5l18.5 36h-7.5z" fill={`url(#${id}d)`} />
    </svg>
  );
}

export function Logo({ showTagline = true, className = '' }) {
  return (
    <span className={`logo ${className}`}>
      <LogoMark className="logo__mark" />
      <span className="logo__text">
        <span className="logo__name">{brand.name}</span>
        {showTagline && <span className="logo__tagline">{brand.tagline}</span>}
      </span>
    </span>
  );
}

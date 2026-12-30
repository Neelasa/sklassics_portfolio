import { useId } from 'react';
import { siteConfig } from '../../config';
import { cx } from '../../lib/utils';

/**
 * Sklassics monogram + wordmark. The brand name always comes from config.js.
 */
export default function BrandMark({ className = '', markOnly = false, markClassName = '' }) {
  const gradientId = useId().replace(/:/g, '');

  return (
    <span className={cx('inline-flex items-center gap-2.5', className)}>
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className={cx('h-9 w-9 shrink-0 drop-shadow-[0_0_18px_rgba(208,38,38,0.34)]', markClassName)}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#EB4747" />
            <stop offset="0.46" stopColor="#E33E3E" />
            <stop offset="0.78" stopColor="#D02626" />
            <stop offset="1" stopColor="#EB4747" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="38" height="38" rx="12" fill={`url(#${gradientId})`} />
        <rect
          x="1.6"
          y="1.6"
          width="36.8"
          height="36.8"
          rx="11.4"
          fill="none"
          stroke="rgba(240,242,245,0.38)"
          strokeWidth="1"
        />
        <path
          d="M26.4 13.4c-1.4-2-4-3-6.8-2.5-3.2.6-5 3-4.4 5.4.7 2.4 3.3 3 5.9 3.5 3 .5 5.3 1.3 5.6 3.7.4 2.9-2.6 5.1-6.4 5.2-3.3.1-6-1.1-7.6-3.5"
          fill="none"
          stroke="#09101B"
          strokeWidth="3.3"
          strokeLinecap="round"
        />
      </svg>
      {!markOnly && (
        <span className="font-display text-[1.3rem] font-semibold tracking-[-0.04em] text-mist">
          {siteConfig.brand}
        </span>
      )}
    </span>
  );
}

import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { cx, hasText, hexToRgb } from '../../lib/utils';

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Renders the real app screenshot when one is supplied. When `screenshot` is
 * empty (or fails to load), it falls back to a branded gradient placeholder
 * screen that clearly shows the app name.
 */
export default function ScreenshotSurface({ app, variant = 'device', eager = false, className = '' }) {
  const [failedSrc, setFailedSrc] = useState(null);

  const accent = app.accentColor || '#22D3EE';
  const accentRgb = hexToRgb(accent);
  const screenshot = hasText(app.screenshot) ? app.screenshot.trim() : '';
  const showImage = Boolean(screenshot) && failedSrc !== screenshot;
  const compact = variant === 'card';

  if (showImage) {
    return (
      <div className={cx('relative h-full w-full overflow-hidden bg-[#0b0f2a]', className)}>
        <img
          src={screenshot}
          alt={`${app.name} app screenshot`}
          className="h-full w-full object-cover"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable="false"
          onError={() => setFailedSrc(screenshot)}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${app.name} — gradient placeholder screen`}
      className={cx(
        'screenshot-placeholder relative flex h-full w-full flex-col overflow-hidden',
        compact ? 'p-4' : 'p-5 pt-11',
        className,
      )}
      style={{ '--accent': accent, '--accent-rgb': accentRgb }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(125% 95% at 12% 0%, rgba(${accentRgb}, 0.5) 0%, transparent 56%),
            radial-gradient(110% 95% at 100% 100%, rgba(124, 58, 237, 0.42) 0%, transparent 58%),
            linear-gradient(165deg, #0e1338 0%, #080b22 56%, #0c1030 100%)
          `,
        }}
      />
      <div aria-hidden="true" className="screenshot-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -right-8 top-1/4 h-32 w-32 rounded-full"
        style={{ background: `radial-gradient(circle, rgba(${accentRgb}, 0.45) 0%, transparent 70%)` }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-10 -left-8 h-36 w-36 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.38) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={cx(
            'rounded-full border border-white/10 bg-white/[0.06] font-semibold uppercase tracking-[0.18em] text-white/60',
            compact ? 'px-2 py-0.5 text-[0.5rem]' : 'px-2.5 py-1 text-[0.55rem]',
          )}
        >
          Preview
        </span>
        <ImageIcon
          aria-hidden="true"
          size={compact ? 13 : 15}
          strokeWidth={1.8}
          className="text-white/40"
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center">
        <span
          className={cx(
            'flex items-center justify-center border font-display font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]',
            compact ? 'h-9 w-9 rounded-xl text-sm' : 'h-14 w-14 rounded-2xl text-xl',
          )}
          style={{
            borderColor: `rgba(${accentRgb}, 0.45)`,
            background: `linear-gradient(145deg, rgba(${accentRgb}, 0.38), rgba(124, 58, 237, 0.28))`,
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.25), 0 12px 28px -12px rgba(${accentRgb}, 0.7)`,
          }}
        >
          {getInitials(app.name)}
        </span>

        <span
          className={cx(
            'mt-3 max-w-full text-balance font-display font-semibold leading-[1.05] tracking-[-0.035em] text-white',
            compact ? 'text-[1.15rem]' : 'text-[1.45rem]',
          )}
        >
          {app.name}
        </span>

        <span
          className={cx(
            'mt-2 font-medium leading-snug text-white/48',
            compact ? 'text-[0.6rem]' : 'text-[0.68rem]',
          )}
        >
          Screenshot coming soon
        </span>
      </div>

      {!compact && (
        <div aria-hidden="true" className="relative z-10 mt-2 space-y-2">
          <div className="h-9 rounded-xl border border-white/8 bg-white/[0.055] p-2">
            <div className="h-1.5 w-2/3 rounded-full bg-white/20" />
            <div className="mt-1.5 h-1.5 w-2/5 rounded-full bg-white/10" />
          </div>
          <div className="flex gap-2">
            <div className="h-8 flex-1 rounded-xl border border-white/8 bg-white/[0.045]" />
            <div
              className="h-8 flex-1 rounded-xl border"
              style={{
                borderColor: `rgba(${accentRgb}, 0.28)`,
                background: `linear-gradient(135deg, rgba(${accentRgb}, 0.28), rgba(124, 58, 237, 0.18))`,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

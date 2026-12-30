import DeviceMockup from './DeviceMockup';
import AppLinkButton from '../ui/AppLinkButton';
import { cx, hasText, hexToRgb } from '../../lib/utils';

/**
 * One app's storytelling panel. Used in two layouts:
 *  - "horizontal": wide glass panel on the GSAP-pinned desktop track
 *  - "stacked":    responsive vertical card for mobile / reduced motion
 */
export default function ShowcasePanel({ app, index, total, variant = 'horizontal' }) {
  const accent = app.accentColor || '#22D3EE';
  const accentRgb = hexToRgb(accent);
  const description = hasText(app.description) ? app.description.trim() : '';
  const number = String(index + 1).padStart(2, '0');
  const totalLabel = String(total).padStart(2, '0');
  const style = { '--accent': accent, '--accent-rgb': accentRgb };

  const accentGlow = (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full"
      style={{
        background: `radial-gradient(circle, rgba(${accentRgb}, 0.3) 0%, rgba(${accentRgb}, 0.05) 42%, transparent 70%)`,
      }}
    />
  );

  const indexWatermark = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-1 right-4 select-none font-display text-[7rem] font-semibold leading-none tracking-[-0.09em] text-white/[0.035] sm:text-[9rem]"
    >
      {number}
    </span>
  );

  const copy = (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-mist/75">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: accent, boxShadow: `0 0 10px 1px rgba(${accentRgb}, 0.85)` }}
          />
          {app.group}
        </span>
        <span className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-mist/35">
          {number} <span className="text-mist/20">/</span> {totalLabel}
        </span>
      </div>

      <h3
        className={cx(
          'mt-5 text-balance font-display font-semibold leading-[0.98] tracking-[-0.045em] text-mist',
          variant === 'horizontal'
            ? 'text-[clamp(2.05rem,3.3vw,3.45rem)]'
            : 'mt-4 text-[clamp(2rem,7.4vw,2.8rem)] sm:mt-5',
        )}
      >
        {app.name}
      </h3>

      <p
        className={cx(
          'mt-4 max-w-md leading-relaxed',
          variant === 'horizontal' ? 'text-[0.94rem] xl:text-base' : 'text-[0.95rem] sm:text-base',
          description ? 'text-mist/65' : 'italic text-mist/42',
        )}
      >
        {description || 'Description coming soon.'}
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <AppLinkButton app={app} size="md" />
      </div>
    </>
  );

  if (variant === 'stacked') {
    return (
      <article
        className="showcase-panel relative overflow-hidden rounded-[2rem] p-5 sm:p-8"
        style={style}
        aria-label={`${app.name} — ${app.group}`}
      >
        {accentGlow}
        {indexWatermark}
        <div className="relative z-10 flex flex-col items-center gap-7 sm:flex-row sm:items-center sm:gap-8 lg:gap-12">
          <div className="flex h-[300px] w-full max-w-[260px] shrink-0 items-center justify-center sm:h-[370px] sm:w-[220px] sm:max-w-none">
            <DeviceMockup app={app} index={index} className="h-full" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col items-start">{copy}</div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="showcase-panel relative flex h-full w-[clamp(640px,59vw,900px)] shrink-0 items-center overflow-hidden rounded-[2.25rem] p-6 xl:p-8"
      style={style}
      aria-label={`${app.name} — ${app.group}`}
    >
      {accentGlow}
      {indexWatermark}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />

      <div className="relative z-10 grid h-full w-full grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] items-center gap-6 xl:gap-10">
        <div className="flex h-full min-h-0 items-center justify-center">
          <DeviceMockup app={app} index={index} className="h-full" />
        </div>
        <div className="flex min-w-0 flex-col items-start">{copy}</div>
      </div>
    </article>
  );
}

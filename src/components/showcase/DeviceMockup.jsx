import { useRef } from 'react';
import { useInView } from 'framer-motion';
import ScreenshotSurface from '../ui/ScreenshotSurface';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { cx, hexToRgb } from '../../lib/utils';

/**
 * Floating phone mockup with a glass bezel and glowing backing plate.
 * The gentle bobbing animation is paused whenever the mockup is off-screen or
 * the visitor prefers reduced motion.
 */
export default function DeviceMockup({ app, index = 0, className = '' }) {
  const hostRef = useRef(null);
  const inView = useInView(hostRef, { amount: 0.15 });
  const reduceMotion = usePrefersReducedMotion();
  const paused = reduceMotion || !inView;

  const accent = app.accentColor || '#22D3EE';
  const accentRgb = hexToRgb(accent);

  return (
    <div
      ref={hostRef}
      className={cx('device-mockup relative flex w-full items-center justify-center', className)}
      style={{ '--accent': accent, '--accent-rgb': accentRgb }}
    >
      <div aria-hidden="true" className="device-glow" />

      <div
        className={cx(
          'device-float relative',
          paused && 'is-paused',
          reduceMotion && 'is-reduced',
        )}
        style={{ animationDelay: `${-((index % 5) * 0.85)}s` }}
      >
        <div aria-hidden="true" className="device-backplate" />

        <div className="device-frame">
          <span aria-hidden="true" className="device-button device-button--silence" />
          <span aria-hidden="true" className="device-button device-button--volup" />
          <span aria-hidden="true" className="device-button device-button--voldown" />
          <span aria-hidden="true" className="device-button device-button--power" />

          <div className="device-screen">
            <ScreenshotSurface app={app} variant="device" eager={index === 0} />
            <span aria-hidden="true" className="device-island" />
            <span aria-hidden="true" className="device-glare" />
          </div>
        </div>
      </div>
    </div>
  );
}

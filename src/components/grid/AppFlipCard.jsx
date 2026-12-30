import { useEffect, useRef, useState } from 'react';
import { RotateCcw, RotateCw } from 'lucide-react';
import AppLinkButton from '../ui/AppLinkButton';
import Button from '../ui/Button';
import ScreenshotSurface from '../ui/ScreenshotSurface';
import useMediaQuery from '../../hooks/useMediaQuery';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { cx, hasText, hexToRgb } from '../../lib/utils';

const HOVER_FLIP_DELAY = 420;

/**
 * Glass app card with a 3D flip, pointer tilt and spotlight.
 *
 * Flip triggers:
 *  - Hover intent (fine pointers): tilts/spotlights immediately, flips after 420ms.
 *  - Tap / click: toggles the card.
 *  - Keyboard focus: Tab focuses the card and reveals the back; Enter/Space toggle;
 *    Escape (or the Back button) returns to the preview.
 *
 * The back face is inert while hidden, so its link and Back button only enter the
 * tab order once the card is actually flipped.
 */
export default function AppFlipCard({ app, index = 0, total = 9 }) {
  const reduceMotion = usePrefersReducedMotion();
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');

  const sceneRef = useRef(null);
  const tiltRef = useRef(null);
  const hoverTimerRef = useRef(null);
  const frameRef = useRef(0);
  const pointerRef = useRef(null);
  const keyboardModeRef = useRef(false);
  const suppressFocusFlipRef = useRef(false);

  const [hoverFlipped, setHoverFlipped] = useState(false);
  const [focusFlipped, setFocusFlipped] = useState(false);
  const [manualFlipped, setManualFlipped] = useState(false);
  const [suppressHover, setSuppressHover] = useState(false);
  const [isTilting, setIsTilting] = useState(false);

  const flipped = manualFlipped || hoverFlipped || focusFlipped;
  const tiltEnabled = finePointer && !reduceMotion;

  const accent = app.accentColor || '#22D3EE';
  const accentRgb = hexToRgb(accent);
  const description = hasText(app.description) ? app.description.trim() : '';
  const number = String(index + 1).padStart(2, '0');
  const totalLabel = String(total).padStart(2, '0');

  // Track whether the last input was keyboard or pointer so mouse clicks on the
  // card don't trigger the keyboard-focus flip as well.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Tab') keyboardModeRef.current = true;
    };
    const onPointerDown = () => {
      keyboardModeRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, []);

  useEffect(
    () => () => {
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    },
    [],
  );

  const clearHoverTimer = () => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const resetTilt = () => {
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
    pointerRef.current = null;

    const scene = sceneRef.current;
    if (scene) {
      scene.style.setProperty('--spot-x', '80%');
      scene.style.setProperty('--spot-y', '10%');
    }

    const tilt = tiltRef.current;
    if (tilt) {
      tilt.style.setProperty('--tilt-x', '0deg');
      tilt.style.setProperty('--tilt-y', '0deg');
      tilt.style.setProperty('--lift', '0px');
    }
  };

  const handlePointerEnter = (event) => {
    if (event.pointerType !== 'mouse' || !finePointer) return;

    if (tiltEnabled) setIsTilting(true);
    if (suppressHover || manualFlipped || focusFlipped) return;

    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      hoverTimerRef.current = null;
      setHoverFlipped(true);
    }, HOVER_FLIP_DELAY);
  };

  const handlePointerMove = (event) => {
    if (!tiltEnabled || event.pointerType !== 'mouse') return;
    const scene = sceneRef.current;
    if (!scene) return;

    const rect = scene.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    pointerRef.current = { px, py };

    if (frameRef.current) return;
    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0;
      const pointer = pointerRef.current;
      const host = sceneRef.current;
      const tilt = tiltRef.current;
      if (!pointer || !host || !tilt) return;

      host.style.setProperty('--spot-x', `${(pointer.px * 100).toFixed(1)}%`);
      host.style.setProperty('--spot-y', `${(pointer.py * 100).toFixed(1)}%`);
      tilt.style.setProperty('--tilt-x', `${((0.5 - pointer.py) * 7).toFixed(2)}deg`);
      tilt.style.setProperty('--tilt-y', `${((pointer.px - 0.5) * 9).toFixed(2)}deg`);
      tilt.style.setProperty('--lift', '10px');
    });
  };

  const handlePointerLeave = () => {
    clearHoverTimer();
    setIsTilting(false);
    setHoverFlipped(false);
    setSuppressHover(false);
    resetTilt();
  };

  const flipToFront = () => {
    clearHoverTimer();
    setManualFlipped(false);
    setFocusFlipped(false);
    setHoverFlipped(false);
    setSuppressHover(true);

    // If focus was inside the back face (Back button, link, Escape), move it to
    // the card itself before that face becomes inert.
    const scene = sceneRef.current;
    if (
      scene &&
      scene.contains(document.activeElement) &&
      document.activeElement !== scene
    ) {
      suppressFocusFlipRef.current = true;
      keyboardModeRef.current = false;
      scene.focus({ preventScroll: true });
    }
  };

  const toggleFlip = () => {
    if (flipped) {
      flipToFront();
      return;
    }
    clearHoverTimer();
    setSuppressHover(false);
    setManualFlipped(true);
  };

  const handleClick = (event) => {
    if (event.target instanceof Element && event.target.closest('a, button')) return;
    toggleFlip();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      if (flipped) {
        event.stopPropagation();
        flipToFront();
      }
      return;
    }

    if (event.target !== event.currentTarget) return;

    if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
      event.preventDefault();
      toggleFlip();
    }
  };

  const handleFocus = (event) => {
    if (event.target === event.currentTarget) {
      if (suppressFocusFlipRef.current) {
        suppressFocusFlipRef.current = false;
        return;
      }
      if (keyboardModeRef.current) setFocusFlipped(true);
      return;
    }

    // Focus moved to a control inside the revealed back face — keep it open.
    if (flipped) setFocusFlipped(true);
  };

  const handleBlur = (event) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    setFocusFlipped(false);
    setSuppressHover(false);
  };

  const handleBack = (event) => {
    event.stopPropagation();
    flipToFront();
  };

  return (
    <div
      ref={sceneRef}
      className={cx(
        'flip-scene group relative h-[420px] w-full sm:h-[400px] lg:h-[416px]',
        isTilting && 'is-tilting',
        reduceMotion && 'is-reduced',
      )}
      style={{
        '--accent': accent,
        '--accent-rgb': accentRgb,
        '--spot-x': '80%',
        '--spot-y': '10%',
      }}
      role="group"
      tabIndex={0}
      aria-roledescription="flip card"
      aria-label={`${app.name} app card. Use Enter or Space to flip it over.`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
    >
      <div ref={tiltRef} className="flip-tilt">
        <div className={cx('flip-inner', flipped && 'is-flipped')}>
          {/* Front: preview */}
          <div
            className="flip-face flip-face--front"
            aria-hidden={flipped ? 'true' : undefined}
          >
            <div aria-hidden="true" className="flip-spotlight" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-center justify-between gap-3">
                <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-mist/72">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: accent, boxShadow: `0 0 9px 1px rgba(${accentRgb}, 0.85)` }}
                  />
                  {app.group}
                </span>
                <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-mist/35">
                  {number} <span className="text-mist/20">/</span> {totalLabel}
                </span>
              </div>

              <div className="relative mt-3 min-h-[7.25rem] flex-1 overflow-hidden rounded-[1.2rem] border border-white/10 bg-[#080b22] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <ScreenshotSurface app={app} variant="card" eager={index < 3} />
              </div>

              <div className="mt-4 flex items-end justify-between gap-3">
                <h3 className="text-balance font-display text-[1.5rem] font-semibold leading-[1.04] tracking-[-0.04em] text-mist">
                  {app.name}
                </h3>
                <span className="glass-chip inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-mist/58">
                  <RotateCw aria-hidden="true" size={12} strokeWidth={2.1} />
                  Flip
                </span>
              </div>
            </div>
          </div>

          {/* Back: description + link */}
          <div
            className="flip-face flip-face--back"
            aria-hidden={!flipped}
            inert={!flipped ? true : undefined}
          >
            <div aria-hidden="true" className="flip-spotlight" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 right-2 z-0 select-none font-display text-[11rem] font-semibold leading-none tracking-[-0.09em]"
              style={{ color: `rgba(${accentRgb}, 0.085)` }}
            >
              {app.name.charAt(0)}
            </span>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-center justify-between gap-3">
                <span className="glass-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.15em] text-mist/72">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: accent, boxShadow: `0 0 9px 1px rgba(${accentRgb}, 0.85)` }}
                  />
                  {app.group}
                </span>
                <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-mist/35">
                  {number} <span className="text-mist/20">/</span> {totalLabel}
                </span>
              </div>

              <h3 className="mt-4 text-balance font-display text-[clamp(1.65rem,2.2vw,2.05rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-mist">
                {app.name}
              </h3>

              <div className="mt-3 min-h-0 flex-1 overflow-y-auto pr-1" data-lenis-prevent>
                <p
                  className={cx(
                    'text-[0.92rem] leading-relaxed',
                    description ? 'text-mist/68' : 'italic text-mist/42',
                  )}
                >
                  {description || 'Description coming soon.'}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                <AppLinkButton app={app} size="sm" tabIndex={flipped ? 0 : -1} />
                <Button
                  variant="ghost"
                  size="sm"
                  tabIndex={flipped ? 0 : -1}
                  leftIcon={<RotateCcw aria-hidden="true" size={14} strokeWidth={2.1} />}
                  onClick={handleBack}
                >
                  Back
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { Globe2, Smartphone } from 'lucide-react';
import BrandMark from '../layout/BrandMark';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { siteConfig } from '../../config';
import { cx } from '../../lib/utils';

/**
 * Hero centrepiece: a liquid-morphing red blob built from layered gradients,
 * tilted orbit rings, drifting droplets and floating glass chips. CSS animations
 * are paused whenever the blob leaves the viewport or reduced motion is on.
 */
export default function LiquidBlob() {
  const sceneRef = useRef(null);
  const inView = useInView(sceneRef, { amount: 0.05 });
  const reduceMotion = usePrefersReducedMotion();
  const paused = reduceMotion || !inView;

  return (
    <div
      ref={sceneRef}
      aria-hidden="true"
      className={cx(
        'liquid-scene relative mx-auto aspect-square w-full max-w-[330px] sm:max-w-[430px] lg:max-w-[580px]',
        paused && 'is-paused',
        reduceMotion && 'is-reduced',
      )}
    >
      <div className="liquid-aura" />
      <span className="liquid-orbit liquid-orbit--outer" />
      <span className="liquid-orbit liquid-orbit--inner" />

      <div className="liquid-blob">
        <div className="liquid-blob__layer liquid-blob__layer--main" />
        <div className="liquid-blob__gloss" />
      </div>

      <span className="liquid-drop liquid-drop--one" />
      <span className="liquid-drop liquid-drop--two" />
      <span className="liquid-drop liquid-drop--three" />

      <div className="liquid-chip liquid-chip--mobile glass-chip">
        <Smartphone size={15} strokeWidth={2} className="text-accent-icon" />
        <span>Mobile</span>
      </div>

      <div className="liquid-chip liquid-chip--web glass-chip">
        <Globe2 size={15} strokeWidth={2} className="text-accent-icon" />
        <span>Web</span>
      </div>

      <div className="liquid-core glass-panel">
        <BrandMark markOnly markClassName="h-12 w-12 sm:h-14 sm:w-14" />
        <span className="font-display text-base font-semibold tracking-[-0.03em] text-mist sm:text-lg">
          {siteConfig.brand}
        </span>
        <span className="text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-secondary sm:text-[0.62rem]">
          App studio
        </span>
      </div>
    </div>
  );
}

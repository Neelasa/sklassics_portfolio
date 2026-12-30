import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import useMediaQuery from '../../hooks/useMediaQuery';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { cx } from '../../lib/utils';

const INTERACTIVE_SELECTOR =
  'a, button:not([disabled]), [role="button"], [role="group"], [data-cursor], input, textarea, select';

/**
 * Desktop-only custom cursor: a crisp dot with a spring-trailed ring that grows
 * over interactive elements. Disabled on small screens, touch devices and when
 * reduced motion is enabled so the native cursor is never taken away needlessly.
 */
export default function CustomCursor() {
  const fineDesktop = useMediaQuery('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
  const reduceMotion = usePrefersReducedMotion();
  const enabled = fineDesktop && !reduceMotion;

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 380, damping: 34, mass: 0.35 });
  const ringY = useSpring(dotY, { stiffness: 380, damping: 34, mass: 0.35 });

  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);
  const activeRef = useRef(false);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      setActive(false);
      activeRef.current = false;
      return undefined;
    }

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const onMove = (event) => {
      dotX.set(event.clientX);
      dotY.set(event.clientY);
      setVisible(true);

      const target = event.target instanceof Element ? event.target : null;
      const isActive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (isActive !== activeRef.current) {
        activeRef.current = isActive;
        setActive(isActive);
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    root.addEventListener('mouseleave', onLeave);
    root.addEventListener('mouseenter', onEnter);

    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      root.removeEventListener('mouseleave', onLeave);
      root.removeEventListener('mouseenter', onEnter);
    };
  }, [enabled, dotX, dotY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="cursor-layer hidden lg:block">
      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY, opacity: visible ? 1 : 0 }}
      />
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
      >
        <span className={cx('cursor-ring__visual', active && 'is-active')} />
      </motion.div>
    </div>
  );
}

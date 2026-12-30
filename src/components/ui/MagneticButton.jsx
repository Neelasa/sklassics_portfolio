import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import Button from './Button';
import useMediaQuery from '../../hooks/useMediaQuery';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { cx } from '../../lib/utils';

/**
 * Wraps the shared Button with a playful magnetic pull toward the pointer.
 * Automatically disabled on touch devices and when reduced motion is requested.
 */
export default function MagneticButton({
  children,
  strength = 0.22,
  className = '',
  buttonClassName = '',
  disabled = false,
  ...buttonProps
}) {
  const reduceMotion = usePrefersReducedMotion();
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const enabled = finePointer && !reduceMotion && !disabled;

  const hostRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.35 });

  const handlePointerMove = (event) => {
    if (!enabled || event.pointerType !== 'mouse' || !hostRef.current) return;
    const rect = hostRef.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <span
      ref={hostRef}
      className={cx('inline-flex max-w-full align-middle', className)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
    >
      <motion.span
        className={cx('inline-flex max-w-full', className)}
        style={{ x: enabled ? springX : 0, y: enabled ? springY : 0 }}
      >
        <Button disabled={disabled} className={buttonClassName} {...buttonProps}>
          {children}
        </Button>
      </motion.span>
    </span>
  );
}

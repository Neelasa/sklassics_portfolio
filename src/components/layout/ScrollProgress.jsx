import { motion, useScroll, useSpring } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

/**
 * Thin aurora progress bar pinned to the very top of the viewport. Driven by
 * scroll position and animated with transform: scaleX only.
 */
export default function ScrollProgress() {
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.3,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px] bg-white/[0.04]"
    >
      <motion.div
        className="h-full w-full origin-left rounded-r-full"
        style={{
          scaleX: reduceMotion ? scrollYProgress : smoothProgress,
          background:
            'linear-gradient(90deg, #22D3EE 0%, #7C3AED 38%, #F472B6 70%, #34D399 100%)',
          boxShadow: '0 0 16px rgba(34, 211, 238, 0.65)',
          willChange: 'transform',
        }}
      />
    </div>
  );
}

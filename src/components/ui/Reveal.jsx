import { motion } from 'framer-motion';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { EASE_OUT } from '../../lib/utils';

/**
 * Scroll-triggered reveal (opacity + transform only). Renders a plain element
 * when the visitor prefers reduced motion, so content is never hidden.
 */
export default function Reveal({
  as = 'div',
  children,
  className = '',
  delay = 0,
  duration = 0.75,
  y = 28,
  amount = 0.2,
  once = true,
  ...rest
}) {
  const reduceMotion = usePrefersReducedMotion();

  if (reduceMotion) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount, margin: '0px 0px -8% 0px' }}
      transition={{ duration, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

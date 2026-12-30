import { useRef, useState } from 'react';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { cx } from '../../lib/utils';

/**
 * Single button primitive used everywhere on the site.
 *
 * - Renders an <a> when given an href, otherwise a <button>.
 * - Adds a ripple at the click position (disabled for reduced motion).
 * - Routes in-page "#" links through Lenis smooth scrolling.
 * - Renders a real disabled button when `disabled` is true.
 */
export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  disabled = false,
  external = false,
  leftIcon = null,
  rightIcon = null,
  className = '',
  onClick,
  type = 'button',
  ...rest
}) {
  const smooth = useSmoothScroll();
  const reduceMotion = usePrefersReducedMotion();
  const [ripples, setRipples] = useState([]);
  const rippleId = useRef(0);

  const addRipple = (event) => {
    if (reduceMotion || disabled) return;
    const host = event.currentTarget;
    const rect = host.getBoundingClientRect();
    let x = rect.width / 2;
    let y = rect.height / 2;

    if (event.clientX || event.clientY) {
      x = event.clientX - rect.left;
      y = event.clientY - rect.top;
    }

    const size = Math.max(rect.width, rect.height) * 2.5;
    rippleId.current += 1;
    const id = rippleId.current;
    // Keep at most four live ripples; older ones have usually finished by then.
    setRipples((current) => [...current.slice(-3), { id, x, y, size }]);
  };

  const removeRipple = (id) => {
    setRipples((current) => current.filter((ripple) => ripple.id !== id));
  };

  const handleClick = (event) => {
    if (disabled) {
      event.preventDefault();
      return;
    }

    addRipple(event);
    onClick?.(event);
    if (event.defaultPrevented) return;

    if (typeof href === 'string' && href.startsWith('#') && smooth) {
      event.preventDefault();
      smooth.scrollTo(href);
    }
  };

  const isLink = Boolean(href) && !disabled;
  const classes = cx(
    'btn',
    disabled ? 'btn--disabled' : `btn--${variant}`,
    `btn--${size}`,
    className,
  );

  const content = (
    <>
      <span className="btn__label">
        {leftIcon}
        <span>{children}</span>
        {rightIcon}
      </span>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          aria-hidden="true"
          className="btn__ripple"
          style={{
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
          }}
          onAnimationEnd={() => removeRipple(ripple.id)}
        />
      ))}
    </>
  );

  if (isLink) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} className={classes} onClick={handleClick} {...externalProps} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={handleClick}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {content}
    </button>
  );
}

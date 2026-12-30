import { useSmoothScroll } from '../../providers/SmoothScrollProvider';

/**
 * Anchor that hands in-page navigation to Lenis (or native instant scrolling
 * when reduced motion is requested).
 */
export default function ScrollLink({ href, onClick, children, ...rest }) {
  const smooth = useSmoothScroll();

  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (typeof href === 'string' && href.startsWith('#') && smooth) {
      event.preventDefault();
      smooth.scrollTo(href);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

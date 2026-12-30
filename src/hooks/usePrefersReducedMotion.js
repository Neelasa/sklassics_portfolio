import useMediaQuery from './useMediaQuery';

/** True when the visitor has asked the OS to minimise non-essential motion. */
export default function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

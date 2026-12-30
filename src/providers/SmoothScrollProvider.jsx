import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const SmoothScrollContext = createContext(null);

/**
 * Wires Lenis into GSAP's ticker + ScrollTrigger so smooth scrolling, pinned
 * sections and scrubbed timelines all share one frame loop. When the visitor
 * prefers reduced motion, nothing is smoothly interpolated: native scrolling
 * and anchor jumps take over.
 */
export default function SmoothScrollProvider({ children }) {
  const reduceMotion = usePrefersReducedMotion();
  const lenisRef = useRef(null);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();

    if (reduceMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
      const id = window.requestAnimationFrame(refresh);
      return () => window.cancelAnimationFrame(id);
    }

    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      syncTouch: false,
      anchors: false,
    });

    lenisRef.current = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Fonts and late images can change layout heights; refresh once settled.
    const settle = window.setTimeout(refresh, 300);
    document.fonts?.ready?.then(refresh).catch(() => {});
    window.addEventListener('load', refresh);

    return () => {
      window.clearTimeout(settle);
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(raf);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduceMotion]);

  const scrollTo = useCallback(
    (target, options = {}) => {
      const { offset = 0, immediate = false } = options;
      const isTop = target === '#top' || target === 'top' || target === 0;
      const node =
        isTop || typeof target !== 'string'
          ? isTop
            ? null
            : target
          : document.querySelector(target);

      if (!isTop && !node) return;

      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(isTop ? 0 : node, {
          offset,
          duration: immediate || reduceMotion ? 0 : 1.25,
          immediate: immediate || reduceMotion,
          force: true,
        });
        return;
      }

      const behavior = reduceMotion || immediate ? 'auto' : 'smooth';
      if (isTop) {
        window.scrollTo({ top: 0, behavior });
      } else {
        node.scrollIntoView({ behavior, block: 'start' });
      }
    },
    [reduceMotion],
  );

  const value = useMemo(
    () => ({ scrollTo, reduceMotion }),
    [scrollTo, reduceMotion],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

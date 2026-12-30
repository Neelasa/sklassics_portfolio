import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MoveRight } from 'lucide-react';
import { apps } from '../../data/apps';
import ShowcasePanel from './ShowcasePanel';
import Reveal from '../ui/Reveal';
import useMediaQuery from '../../hooks/useMediaQuery';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);

// Extra scroll room after the final panel has slid in, so the last panel rests
// on screen for a beat before the page continues.
const END_TAIL = 0.35;

function ShowcaseIntro({ horizontal = false }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div>
        <p className="eyebrow">App showcase</p>
        <h2 className="mt-4 text-balance font-display text-[clamp(2.3rem,5vw,4.4rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-mist">
          Three collections.{' '}
          <span className="text-gradient-soft">One story.</span>
        </h2>
      </div>

      {horizontal ? (
        <div className="hidden items-center gap-3 pb-1 xl:flex">
          <span className="glass-chip rounded-full px-4 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-mist/58">
            Scroll to move sideways
          </span>
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-cyan-200"
          >
            <MoveRight size={17} strokeWidth={1.9} />
          </span>
        </div>
      ) : (
        <p className="max-w-sm pb-1 text-sm leading-relaxed text-mist/55 sm:text-[0.95rem]">
          Browse the full line-up one app at a time, grouped into Townzy family,
          Ride and Business.
        </p>
      )}
    </div>
  );
}

/**
 * App showcase.
 *
 * Desktop (>=1024px wide, >=600px tall, motion allowed): a CSS `position: sticky`
 * stage is held inside a tall section while GSAP ScrollTrigger scrubs the
 * horizontal track sideways — one glass panel per app. Using sticky instead of
 * fixed-position pinning keeps layout stable (no CLS) while Lenis scrolls.
 *
 * Mobile / tablet / short windows / reduced motion: the same panels render as a
 * vertical stack with no pinning and no horizontal hijacking.
 */
export default function AppShowcase() {
  const isDesktop = useMediaQuery('(min-width: 1024px) and (min-height: 600px)');
  const reduceMotion = usePrefersReducedMotion();
  const useHorizontal = isDesktop && !reduceMotion;

  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    if (!useHorizontal) return undefined;

    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return undefined;

    const refresh = () => ScrollTrigger.refresh();
    const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

    // The sticky stage's parent must be exactly one viewport + the travel
    // distance + the end tail tall. Recomputed before every ScrollTrigger
    // refresh so resizing or late font loading never leaves stale spacing.
    const syncHeight = () => {
      const viewportHeight = pin.clientHeight || window.innerHeight;
      const travel = getDistance() + viewportHeight * END_TAIL;
      section.style.height = `${Math.round(viewportHeight + travel)}px`;
    };

    syncHeight();

    const context = gsap.context(() => {
      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          // Section height minus the sticky stage height equals the travel
          // distance, so `bottom bottom` ends exactly when the track finishes.
          end: 'bottom bottom',
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    ScrollTrigger.addEventListener('refreshInit', syncHeight);

    const rafId = window.requestAnimationFrame(refresh);
    window.addEventListener('load', refresh);
    document.fonts?.ready?.then(refresh).catch(() => {});

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('load', refresh);
      ScrollTrigger.removeEventListener('refreshInit', syncHeight);
      context.revert();
      section.style.height = '';
      // When switching layouts the tall section collapses; refresh so the
      // sections below it (and any triggers) recalculate their positions.
      window.requestAnimationFrame(refresh);
    };
  }, [useHorizontal]);

  if (!useHorizontal) {
    return (
      <section id="apps" className="relative py-24 sm:py-28 lg:py-32">
        <div className="section-shell">
          <Reveal>
            <ShowcaseIntro />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:mt-14 lg:gap-7">
            {apps.map((app, index) => (
              <Reveal key={app.name} y={34} amount={0.12}>
                <ShowcasePanel
                  app={app}
                  index={index}
                  total={apps.length}
                  variant="stacked"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="apps" ref={sectionRef} className="relative">
      <div
        ref={pinRef}
        data-pinned="sticky"
        className="sticky top-0 flex h-dvh flex-col overflow-hidden"
      >
        <div className="relative z-10 shrink-0 px-[var(--page-gutter)] pt-24 lg:pt-28">
          <div className="mx-auto w-full max-w-7xl">
            <ShowcaseIntro horizontal />
          </div>
        </div>

        <div className="relative z-10 min-h-0 flex-1 py-5 lg:py-6">
          <div
            ref={trackRef}
            className="showcase-track flex h-full items-stretch gap-5 pl-[var(--page-gutter)] pr-[clamp(4rem,16vw,18rem)] xl:gap-7"
          >
            {apps.map((app, index) => (
              <ShowcasePanel
                key={app.name}
                app={app}
                index={index}
                total={apps.length}
                variant="horizontal"
              />
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-12 bg-gradient-to-t from-[#070A1F] to-transparent"
        />
      </div>
    </section>
  );
}

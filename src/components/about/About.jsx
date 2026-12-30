import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutPoints } from '../../data/about';
import Reveal from '../ui/Reveal';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import useMediaQuery from '../../hooks/useMediaQuery';
import { siteConfig } from '../../config';

gsap.registerPlugin(ScrollTrigger);

const SCROLL_SPAN = Math.max(1, aboutPoints.length - 1) * 1.05;

function numberLabel(index) {
  return String(index + 1).padStart(2, '0');
}

/**
 * Studio section.
 *
 * Motion allowed: the panel is pinned with CSS `position: sticky` inside a tall
 * section (no fixed-position jump, so no layout shift), while GSAP ScrollTrigger
 * scrubs the timeline that crossfades the placeholder points on the right. The
 * heading stays put on the left.
 *
 * Reduced motion or very short viewports (landscape phones): no pin and no
 * scrubbing — all points render as a static list so nothing gets clipped.
 */
export default function About() {
  const reduceMotion = usePrefersReducedMotion();
  const compactViewport = useMediaQuery('(max-height: 540px)');
  const pinEnabled = !reduceMotion && !compactViewport;

  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    if (!pinEnabled) return undefined;

    const section = sectionRef.current;
    const pin = pinRef.current;
    const stage = stageRef.current;
    if (!section || !pin || !stage) return undefined;

    const steps = gsap.utils.toArray(stage.querySelectorAll('[data-about-step]'));
    const dots = gsap.utils.toArray(pin.querySelectorAll('[data-about-dot]'));
    if (steps.length === 0) return undefined;

    const refresh = () => ScrollTrigger.refresh();

    const context = gsap.context(() => {
      gsap.set(steps, { autoAlpha: 0, y: 38 });
      gsap.set(steps[0], { autoAlpha: 1, y: 0 });

      if (dots.length) {
        gsap.set(dots, {
          opacity: 0.24,
          scaleX: 0.68,
          transformOrigin: 'left center',
        });
        gsap.set(dots[0], { opacity: 1, scaleX: 1 });
      }

      const total = steps.length;

      const timeline = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          // The section is 100dvh tall + SCROLL_SPAN viewport heights, so the
          // sticky panel is held for exactly SCROLL_SPAN viewport heights.
          end: 'bottom bottom',
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });

      for (let index = 1; index < total; index += 1) {
        const at = index - 0.25;

        timeline
          .to(steps[index - 1], { autoAlpha: 0, y: -34, duration: 0.5 }, at)
          .to(steps[index], { autoAlpha: 1, y: 0, duration: 0.5 }, at + 0.08);

        if (dots[index - 1] && dots[index]) {
          timeline
            .to(dots[index - 1], { opacity: 0.24, scaleX: 0.68, duration: 0.35 }, at)
            .to(dots[index], { opacity: 1, scaleX: 1, duration: 0.35 }, at + 0.08);
        }
      }
    }, section);

    const rafId = window.requestAnimationFrame(refresh);
    window.addEventListener('load', refresh);
    document.fonts?.ready?.then(refresh).catch(() => {});

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('load', refresh);
      context.revert();
      window.requestAnimationFrame(refresh);
    };
  }, [pinEnabled]);

  if (!pinEnabled) {
    return (
      <section id="about" className="relative py-24 sm:py-28 lg:py-36">
        <div className="section-shell">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <Reveal>
              <p className="eyebrow">The studio</p>
              <h2 className="mt-5 text-balance font-display text-[clamp(2.5rem,5.4vw,5.2rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-mist">
                Built with <span className="text-gradient-soft">intention.</span>
              </h2>
              <p className="about-intro-copy mt-5 max-w-md text-base leading-relaxed text-mist/55">
                A few placeholder notes on how we work — ready to be replaced with
                the real {siteConfig.brand} story.
              </p>
            </Reveal>

            <ol className="space-y-0">
              {aboutPoints.map((point, index) => (
                <Reveal
                  as="li"
                  key={point.title}
                  delay={index * 0.05}
                  y={24}
                  className="about-static-point border-t border-white/10 py-7 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <div>
                    <span className="about-point-index font-display text-sm font-semibold tracking-[0.1em] text-cyan-300/70">
                      {numberLabel(index)}
                    </span>
                    <h3 className="mt-2 text-balance font-display text-[clamp(1.6rem,3vw,2.35rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-mist">
                      {point.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-mist/60 sm:text-base">
                      {point.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative"
      style={{ height: `calc(100dvh + ${(SCROLL_SPAN * 100).toFixed(2)}dvh)` }}
    >
      <div
        ref={pinRef}
        data-pinned="sticky"
        className="sticky top-0 flex h-dvh items-center overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(34,211,238,0.2) 0%, rgba(124,58,237,0.1) 42%, transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-1/4 h-[30rem] w-[30rem] rounded-full opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(244,114,182,0.16) 0%, rgba(124,58,237,0.1) 42%, transparent 70%)',
          }}
        />

        <div className="section-shell relative z-10 w-full pb-6 pt-20 sm:pb-8 sm:pt-24 lg:pb-10 lg:pt-20">
          <div className="grid items-center gap-5 sm:gap-8 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-16">
            <div>
              <p className="eyebrow">The studio</p>
              <h2 className="mt-4 text-balance font-display text-[clamp(2.3rem,10.5vw,3.5rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-mist sm:mt-5 sm:text-[clamp(2.6rem,6vw,4.4rem)] lg:text-[clamp(3.4rem,5.3vw,5.2rem)]">
                Built with <span className="text-gradient-soft">intention.</span>
              </h2>
              <p className="about-intro-copy mt-5 hidden max-w-md text-sm leading-relaxed text-mist/55 sm:block sm:text-base">
                A few placeholder notes on how we work — ready to be replaced with
                the real {siteConfig.brand} story.
              </p>

              <div
                aria-hidden="true"
                className="mt-9 hidden items-center gap-4 lg:flex"
              >
                <div className="flex items-center gap-1.5">
                  {aboutPoints.map((point, index) => (
                    <span
                      key={point.title}
                      data-about-dot
                      className="h-1.5 w-6 rounded-full bg-gradient-to-r from-cyan-300 to-violet-400"
                      style={{ opacity: index === 0 ? 1 : 0.24 }}
                    />
                  ))}
                </div>
                <span className="text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-mist/36">
                  Scroll to move through
                </span>
              </div>
            </div>

            <div
              ref={stageRef}
              aria-hidden="true"
              className="relative h-[clamp(230px,36svh,320px)] sm:h-[300px] lg:h-[clamp(320px,42svh,400px)]"
            >
              {aboutPoints.map((point, index) => (
                <article
                  key={point.title}
                  data-about-step
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <span className="about-point-index hidden font-display text-[clamp(3rem,5vw,4.75rem)] font-semibold leading-none tracking-[-0.05em] text-white/[0.09] sm:block">
                    {numberLabel(index)}
                  </span>
                  <h3 className="mt-0 text-balance font-display text-[clamp(1.9rem,8vw,2.5rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-mist sm:mt-3 sm:text-[clamp(1.9rem,3.4vw,2.85rem)]">
                    {point.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-mist/62 sm:mt-4 sm:text-base lg:text-lg">
                    {point.body}
                  </p>

                  <div className="about-point-footer mt-7 hidden flex-col gap-3.5 sm:flex">
                    <div className="h-px w-full max-w-md bg-gradient-to-r from-cyan-300/60 via-violet-400/40 to-transparent" />
                    <span className="text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-mist/35">
                      Point {numberLabel(index)} of {String(aboutPoints.length).padStart(2, '0')}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Screen-reader version of the visual, auto-hidden stage */}
          <ol className="sr-only">
            {aboutPoints.map((point, index) => (
              <li key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

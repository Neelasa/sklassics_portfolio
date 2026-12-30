import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import FloatingParticles from './FloatingParticles';
import LiquidBlob from './LiquidBlob';
import MagneticButton from '../ui/MagneticButton';
import Reveal from '../ui/Reveal';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { siteConfig } from '../../config';

/**
 * Landing section: oversized headline, liquid blob, particle haze, layered
 * parallax on scroll and two magnetic CTAs. All depth effects are transform /
 * opacity based and switch off under reduced motion.
 */
export default function Hero() {
  const heroRef = useRef(null);
  const reduceMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 190]);
  const particlesY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  const contentMotion = reduceMotion
    ? undefined
    : { y: contentY, opacity: contentOpacity, willChange: 'transform, opacity' };
  const blobMotion = reduceMotion ? undefined : { y: blobY, willChange: 'transform' };
  const particlesMotion = reduceMotion ? undefined : { y: particlesY, willChange: 'transform' };

  return (
    <section
      ref={heroRef}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-20 lg:pt-28"
    >
      {/* Floating particles with their own slower parallax layer */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={particlesMotion}
      >
        <FloatingParticles />
      </motion.div>

      {/* Soft focal glow under the hero content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-[1] h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(208,38,38,0.18) 0%, rgba(227,62,62,0.06) 38%, transparent 68%)',
        }}
      />

      <motion.div
        className="section-shell relative z-10 grid w-full items-center gap-10 sm:gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-6"
        style={contentMotion}
      >
        <div className="relative max-w-[46rem]">
          <Reveal y={18}>
            <div className="glass-chip inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-bright shadow-[0_0_12px_2px_rgba(227,62,62,0.85)]" />
              {siteConfig.brand} · App studio
            </div>
          </Reveal>

          <Reveal
            as="h1"
            delay={0.08}
            y={34}
            className="mt-6 font-display text-[clamp(3rem,13vw,4.2rem)] font-semibold leading-[0.92] tracking-[-0.055em] text-mist sm:mt-7 sm:text-[clamp(3.6rem,10vw,5.6rem)] lg:text-[clamp(4.15rem,7.2vw,7rem)] xl:text-[clamp(4.5rem,7.2vw,7.25rem)]"
          >
            Apps built
            <br />
            to <span className="text-gradient-aurora">feel alive.</span>
          </Reveal>

          <Reveal
            as="p"
            delay={0.18}
            y={24}
            className="mt-6 max-w-xl text-[0.975rem] leading-relaxed text-secondary sm:mt-7 sm:text-lg"
          >
            A closer look at the mobile and web apps built by our team — from the{' '}
            <span className="text-mist">Townzy</span> family to{' '}
            <span className="text-mist">Ride</span> and{' '}
            <span className="text-mist">Business</span>.
          </Reveal>

          <Reveal
            delay={0.28}
            y={22}
            className="mt-8 flex flex-col items-stretch gap-3 min-[500px]:flex-row min-[500px]:flex-wrap min-[500px]:items-center sm:mt-9 sm:gap-4"
          >
            <MagneticButton
              href="#apps"
              variant="primary"
              size="lg"
              className="w-full min-[500px]:w-auto"
              buttonClassName="w-full min-[500px]:w-auto"
              rightIcon={<ArrowDown aria-hidden="true" size={18} strokeWidth={2.1} />}
            >
              View our apps
            </MagneticButton>

            <MagneticButton
              href="#contact"
              variant="secondary"
              size="lg"
              className="w-full min-[500px]:w-auto"
              buttonClassName="w-full min-[500px]:w-auto"
              rightIcon={<ArrowUpRight aria-hidden="true" size={18} strokeWidth={2.1} />}
            >
              Contact us
            </MagneticButton>
          </Reveal>

          <Reveal
            delay={0.42}
            y={14}
            className="mt-10 hidden items-center gap-4 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-muted sm:flex"
          >
            <span className="relative h-8 w-[1.15rem] rounded-full border border-secondary/50">
              <span className="absolute left-1/2 top-1.5 h-1.5 w-0.5 -translate-x-1/2 rounded-full bg-accent-icon/90" />
            </span>
            Scroll to explore
          </Reveal>
        </div>

        <motion.div className="relative w-full" style={blobMotion}>
          <LiquidBlob />
        </motion.div>
      </motion.div>
    </section>
  );
}

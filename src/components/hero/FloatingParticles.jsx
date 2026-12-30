import { useEffect, useRef } from 'react';
import useMediaQuery from '../../hooks/useMediaQuery';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';
import { cx } from '../../lib/utils';

const COLORS = [
  [208, 38, 38], // primary accent
  [227, 62, 62], // bright accent
  [235, 71, 71], // icon accent
  [171, 175, 179], // secondary text
  [240, 242, 245], // heading white
];

/** Pre-render a soft radial sprite per palette colour (fast drawImage blits). */
function createSprites() {
  return COLORS.map(([r, g, b]) => {
    const sprite = document.createElement('canvas');
    sprite.width = 64;
    sprite.height = 64;
    const context = sprite.getContext('2d');
    const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 1)`);
    gradient.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, 0.65)`);
    gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
    context.fillStyle = gradient;
    context.fillRect(0, 0, 64, 64);
    return sprite;
  });
}

/**
 * Lightweight canvas particle haze behind the hero.
 * - 14 particles on mobile, 40 on larger screens.
 * - Static (no loop) under prefers-reduced-motion.
 * - Animation stops when the hero leaves the viewport or the tab is hidden.
 */
export default function FloatingParticles({ className = '' }) {
  const canvasRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 767px)');
  const reduceMotion = usePrefersReducedMotion();
  const count = reduceMotion ? (isMobile ? 9 : 18) : isMobile ? 14 : 40;

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return undefined;

    const context = canvas.getContext('2d');
    if (!context) return undefined;

    const sprites = createSprites();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = 0;
    let running = false;
    let lastTime = 0;
    let inView = true;
    let tabVisible = !document.hidden;

    const createParticle = (initial = true) => {
      const bokeh = Math.random() < 0.2;
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + 24,
        radius: bokeh ? 4.5 + Math.random() * 4.5 : 1 + Math.random() * 2.2,
        alpha: bokeh ? 0.1 + Math.random() * 0.15 : 0.3 + Math.random() * 0.42,
        vx: (Math.random() - 0.5) * 9,
        vy: -(3 + Math.random() * 10),
        twinkle: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.4 + Math.random() * 0.9,
        color: Math.floor(Math.random() * sprites.length),
      };
    };

    const draw = (deltaSeconds) => {
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        if (!reduceMotion && deltaSeconds > 0) {
          particle.x += particle.vx * deltaSeconds;
          particle.y += particle.vy * deltaSeconds;
          particle.twinkle += particle.twinkleSpeed * deltaSeconds;

          if (particle.y < -30) {
            particle.y = height + 24;
            particle.x = Math.random() * width;
          }
          if (particle.x < -30) particle.x = width + 24;
          if (particle.x > width + 30) particle.x = -24;
        }

        const twinkle = reduceMotion ? 1 : 0.68 + 0.32 * Math.sin(particle.twinkle);
        const halo = particle.radius * 7;
        context.globalAlpha = particle.alpha * twinkle;
        context.drawImage(
          sprites[particle.color],
          particle.x - halo / 2,
          particle.y - halo / 2,
          halo,
          halo,
        );
      }

      context.globalAlpha = 1;
    };

    const canRun = () => !reduceMotion && inView && tabVisible && !document.hidden;

    const tick = (time) => {
      if (!canRun()) {
        running = false;
        return;
      }
      const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
      lastTime = time;
      draw(delta);
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (running || !canRun()) return;
      running = true;
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(rafId);
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      const scaleX = width ? nextWidth / width : 1;
      const scaleY = height ? nextHeight / height : 1;

      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particles.length === count) {
        for (const particle of particles) {
          particle.x *= scaleX;
          particle.y *= scaleY;
        }
      } else {
        particles = Array.from({ length: count }, () => createParticle(true));
      }

      draw(0);
    };

    resize();
    start();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
        else stop();
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(canvas);

    const onVisibilityChange = () => {
      tabVisible = !document.hidden;
      if (tabVisible) start();
      else stop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [count, isMobile, reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cx('pointer-events-none block h-full w-full', className)}
    />
  );
}

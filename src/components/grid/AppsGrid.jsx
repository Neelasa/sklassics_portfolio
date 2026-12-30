import { apps } from '../../data/apps';
import AppFlipCard from './AppFlipCard';
import Reveal from '../ui/Reveal';

/**
 * Full line-up in a responsive glass-card grid:
 * 1 column on phones, 2 on tablets, 3 on desktop. Cards reveal on scroll and
 * handle their own tilt / spotlight / flip behaviour.
 */
export default function AppsGrid() {
  return (
    <section id="all-apps" className="relative py-24 sm:py-28 lg:py-36">
      <div className="section-shell">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">All apps</p>
            <h2 className="mt-4 text-balance font-display text-[clamp(2.3rem,5vw,4.4rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-mist">
              Meet the whole{' '}
              <span className="text-gradient-soft">line-up.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-secondary sm:text-[0.95rem] lg:pb-1.5">
            Every app in one place. Hover, tap or tab to a card to flip it over —
            descriptions and live links are waiting on the back.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-3">
          {apps.map((app, index) => (
            <Reveal key={app.name} delay={(index % 3) * 0.07} y={32} amount={0.12}>
              <AppFlipCard app={app} index={index} total={apps.length} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

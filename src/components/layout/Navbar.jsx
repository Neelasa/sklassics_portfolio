import { siteConfig } from '../../config';
import BrandMark from './BrandMark';
import ScrollLink from '../ui/ScrollLink';
import MagneticButton from '../ui/MagneticButton';

/**
 * Floating glass navigation. The links use ScrollLink so Lenis handles the
 * journey; the CTA is a magnetic, rippling Button.
 */
export default function Navbar() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <nav
        aria-label="Primary"
        className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/10 bg-[#090d28]/60 py-2 pl-4 pr-2 shadow-[0_20px_60px_-28px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:pl-5"
      >
        <ScrollLink
          href="#top"
          aria-label={`${siteConfig.brand} — back to top`}
          className="rounded-full"
        >
          <BrandMark />
        </ScrollLink>

        <div className="hidden items-center gap-1 md:flex">
          {siteConfig.nav.map((item) => (
            <ScrollLink
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-mist/65 hover:bg-white/[0.06] hover:text-mist"
            >
              {item.label}
            </ScrollLink>
          ))}
        </div>

        <MagneticButton href="#contact" size="sm" variant="primary" strength={0.16}>
          Let&apos;s talk
        </MagneticButton>
      </nav>
    </header>
  );
}

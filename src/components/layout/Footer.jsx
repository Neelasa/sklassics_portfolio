import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../../config';
import BrandMark from './BrandMark';
import ScrollLink from '../ui/ScrollLink';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative px-5 pb-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <BrandMark markClassName="h-8 w-8" />
          <span className="text-sm text-mist/45">
            © {year} {siteConfig.brand}. All rights reserved.
          </span>
        </div>

        <ScrollLink
          href="#top"
          className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-mist/65 hover:bg-white/[0.06] hover:text-mist"
        >
          Back to top
          <ArrowUp aria-hidden="true" size={15} strokeWidth={2} />
        </ScrollLink>
      </div>
    </footer>
  );
}

import { ArrowUpRight, Clock3 } from 'lucide-react';
import Button from './Button';
import { cx, hasText } from '../../lib/utils';

/**
 * Live link CTA for an app. An empty liveLink never renders a dead anchor —
 * it becomes a clearly disabled "Link coming soon" button instead.
 */
export default function AppLinkButton({ app, size = 'md', className = '', ...rest }) {
  const liveLink = hasText(app.liveLink) ? app.liveLink.trim() : '';

  if (!liveLink) {
    return (
      <Button
        variant="secondary"
        size={size}
        disabled
        className={cx('app-link-disabled', className)}
        leftIcon={<Clock3 aria-hidden="true" size={16} strokeWidth={1.9} />}
        aria-label={`Link for ${app.name} coming soon`}
        {...rest}
      >
        Link coming soon
      </Button>
    );
  }

  return (
    <Button
      href={liveLink}
      external
      variant="primary"
      size={size}
      className={className}
      aria-label={`View ${app.name} live in a new tab`}
      rightIcon={<ArrowUpRight aria-hidden="true" size={17} strokeWidth={2.1} />}
      onClick={(event) => event.stopPropagation()}
      {...rest}
    >
      View live app
    </Button>
  );
}

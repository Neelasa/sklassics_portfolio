import useDocumentVisible from '../../hooks/useDocumentVisible';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

/**
 * Fixed red glow base over deep navy. Only transforms are animated; the blobs use
 * soft radial gradients instead of animated blur filters so the layer stays
 * cheap. Motion pauses when the tab is hidden or reduced motion is requested.
 */
export default function AuroraBackground() {
  const visible = useDocumentVisible();
  const reduceMotion = usePrefersReducedMotion();
  const playState = !visible || reduceMotion ? 'paused' : 'running';

  return (
    <div
      aria-hidden="true"
      className="aurora-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ '--aurora-play': playState }}
    >
      <div className="aurora-blob aurora-blob--crimson" />
      <div className="aurora-blob aurora-blob--garnet" />
      <div className="aurora-blob aurora-blob--rose" />
      <div className="aurora-blob aurora-blob--ember" />
      <div className="aurora-grid absolute inset-0" />
      <div className="aurora-grain absolute inset-0" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-bright/60 to-transparent" />
    </div>
  );
}

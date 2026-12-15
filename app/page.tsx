import BelowFold from './_landing/below-fold';
import Builder from './_landing/builder';
import { Hero } from './_landing/hero';
import { C } from './_landing/shared';
import StickyCta from './_landing/sticky-cta';
import FunnelTracker from '@/components/FunnelTracker';

/* overflow-x-clip, not hidden: hidden makes <main> a scroll container and
   breaks position: sticky inside it. */
export default function Page() {
  return (
    <main className="overflow-x-clip font-body" style={{ background: C.canvas, color: C.ink }}>
      <Hero />
      <BelowFold />
      <StickyCta />
      <Builder />
      <FunnelTracker />
    </main>
  );
}

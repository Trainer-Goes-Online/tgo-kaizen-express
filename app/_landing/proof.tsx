/**
 * 6 · Proof. The Google rating line (placeholder until Kaizen sends it), then
 * the guest video rail.
 */
import { Star } from '@phosphor-icons/react/dist/ssr';

import { BuilderButton } from './builder-trigger';
import { C, Ph, SectionHeading } from './shared';
import TestimonialRail from './testimonial-rail';

export default function Proof() {
  return (
    <section className="py-14 sm:py-20 lg:py-24" style={{ background: C.canvas }}>
      <div className="px-4">
        <SectionHeading eyebrow="REAL GUESTS">
          What guests say <span style={{ color: C.goldDeep }}>after their 4 hours.</span>
        </SectionHeading>

        <p
          className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-center text-[16px] font-extrabold"
          style={{ color: C.ink }}
        >
          <Star weight="fill" className="h-5 w-5" style={{ color: C.goldDeep }} />
          <Ph>[rating]</Ph> from <Ph>[count]</Ph> reviews on Google
        </p>
      </div>

      <TestimonialRail />

      <div className="mx-auto mt-10 max-w-[440px] px-4">
        <BuilderButton full />
      </div>
    </section>
  );
}

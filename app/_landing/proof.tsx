/**
 * 7 · Proof. A rating line, three review cards and a guest-photo slot, every
 * fact a placeholder until Kaizen sends real reviews. Review selection rule
 * from the deck: visitors from outside Goa, in a group or couple, naming one
 * concrete moment, no health claims, written permission for name and photo.
 */
import { Quotes, Star } from '@phosphor-icons/react/dist/ssr';

import { BuilderButton } from './builder-trigger';
import { legoBrick } from './lego-style';
import { C, MediaPlaceholder, Ph, SectionHeading } from './shared';

const REVIEWS = [0, 1, 2];

export default function Proof() {
  return (
    <section className="px-4 py-14 sm:py-20 lg:py-24" style={{ background: C.canvas }}>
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

      <ul className="mx-auto mt-9 grid max-w-[1060px] grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {REVIEWS.map((i) => (
          <li
            key={i}
            data-lego=""
            className="lego-hover-soft relative rounded-3xl px-6 pb-6 pt-8"
            style={{
              ...legoBrick(i),
              background: C.canvas,
              border: `1px solid ${C.line}`,
              borderLeft: `2px solid ${C.goldMid}`,
            }}
          >
            <Quotes
              weight="fill"
              aria-hidden
              className="absolute -top-3 left-5 h-7 w-7"
              style={{ color: C.goldMid }}
            />
            <p className="flex gap-0.5" aria-hidden>
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} weight="fill" className="h-3.5 w-3.5" style={{ color: C.goldMid }} />
              ))}
            </p>
            <p className="mt-3 font-display text-[18px] italic leading-relaxed" style={{ color: C.ink }}>
              &ldquo;<Ph>[real review text]</Ph>&rdquo;
            </p>
            <p className="mt-4 text-[12.5px] font-semibold" style={{ color: C.inkSoft }}>
              <Ph>[first name, city, group type]</Ph>
            </p>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-6 max-w-[1060px]">
        <MediaPlaceholder ratio="16 / 9" label="Real guest photos (with consent)" />
      </div>

      <div className="mx-auto mt-9 max-w-[440px]">
        <BuilderButton full />
      </div>
    </section>
  );
}

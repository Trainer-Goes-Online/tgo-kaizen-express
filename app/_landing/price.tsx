'use client';

/**
 * 5 · Price + No risk. One number that moves with the group, so: a tap-to-set
 * group selector (default 2) driving a single lit figure that re-pops on every
 * change. The promise is welded to the CTA, and the CTA carries the chosen
 * size into the builder.
 */
import { useState } from 'react';

import { BuilderButton } from './builder-trigger';
import { DEFAULT_GROUP, GROUP_PRICE, GROUP_SIZES, PER_PERSON, inr, type GroupSize } from './offer';
import { C, Ph, SectionHeading } from './shared';

export function GroupPicker({
  value,
  onChange,
  label,
}: {
  value: GroupSize;
  onChange: (n: GroupSize) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap justify-center gap-2">
      {GROUP_SIZES.map((n) => (
        <button
          key={n}
          type="button"
          aria-pressed={value === n}
          onClick={() => onChange(n)}
          className="kz-chip kz-chip-round tabular-nums"
        >
          {n}
        </button>
      ))}
    </div>
  );
}

export default function Price() {
  const [group, setGroup] = useState<GroupSize>(DEFAULT_GROUP);
  const total = GROUP_PRICE[group];
  const each = PER_PERSON[group];

  return (
    <section className="px-4 py-14 sm:py-20 lg:py-24" style={{ background: C.canvasAlt }}>
      <SectionHeading eyebrow="HOW MUCH?">
        ₹5,999 a person. <span style={{ color: C.goldDeep }}>Less when friends come along.</span>
      </SectionHeading>

      <div className="mx-auto mt-10 max-w-[560px] text-center">
        <p className="text-[14px] font-semibold" style={{ color: C.inkSoft }}>
          Tap your group size
        </p>
        <div className="mt-4">
          <GroupPicker value={group} onChange={setGroup} label="Tap your group size" />
        </div>

        <div
          className="mx-auto mt-7 rounded-3xl px-6 py-7"
          style={{ background: C.canvas, border: `1px solid ${C.line}`, boxShadow: '0 24px 48px -34px rgba(31,50,92,0.4)' }}
        >
          <p className="text-[13.5px]">
            <Ph>
              <s>₹7,000 a person</s> [only if confirmed]
            </Ph>
          </p>
          {/* Keyed on the size, so the pop replays on every tap. */}
          <p key={group} className="lego-in mt-3" aria-live="polite">
            <span className="kz-price kz-price-now inline-block font-display text-[clamp(30px,6vw,40px)] font-semibold leading-tight tabular-nums">
              <span style={{ color: C.ink }}>{group} of you · </span>
              {total === null ? <Ph>[to confirm]</Ph> : <span className="kz-lit">{inr(total)}</span>}
            </span>
          </p>
          {group > 1 && (
            <p className="mt-2 text-[15px]" style={{ color: C.inkSoft }}>
              Splitting it? About {each === null ? <Ph>[to confirm]</Ph> : inr(each)} each.
            </p>
          )}
        </div>

        <p className="mt-5 text-[15px]" style={{ color: C.ink }}>
          All 4 steps plus brunch at the Kaizen café. <Ph>[GST included / + GST]</Ph>
        </p>

        <div
          className="mx-auto mt-7 rounded-3xl px-6 py-6"
          style={{ background: C.coralBed, border: `1px solid rgba(238,119,120,0.35)` }}
        >
          <p
            className="text-[11px] font-extrabold uppercase tracking-[0.2em]"
            style={{ color: C.coralInk }}
          >
            First Session Promise
          </p>
          <p className="mt-2.5 text-[16px] font-semibold leading-snug" style={{ color: C.ink }}>
            Didn&apos;t enjoy the first session? Get a full refund.
          </p>
          <p className="mt-1 text-[16px] leading-snug" style={{ color: C.ink }}>
            Plans changed? Cancel free up to 48 hours before.
          </p>
        </div>

        <div className="mx-auto mt-7 max-w-[440px]">
          <BuilderButton full preset={{ group }} />
          <p className="mt-3 text-[13.5px] font-medium" style={{ color: C.inkSoft }}>
            Pick your 3 steps and see your exact price.
          </p>
        </div>
      </div>
    </section>
  );
}

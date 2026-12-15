'use client';

/**
 * 9 · FAQ. Ruled ledger (R4): hairline rows, Q.0X ordinals, the open row on a
 * warm wash with a left stripe and the plus turning to a cross. The first row
 * opens by default. The deck gives this section an eyebrow and no headline,
 * so it runs without one.
 */
import { Plus } from '@phosphor-icons/react/dist/ssr';
import { useState } from 'react';

import { ANCHOR_PER_PERSON, GROUP_PRICE, GROUP_SIZES, PER_PERSON, inr } from './offer';
import { C, Ph, SectionEyebrow } from './shared';

function PriceTable() {
  return (
    <table className="mt-4 w-full max-w-[420px] border-collapse text-left text-[14px] tabular-nums">
      <thead>
        <tr>
          {['Group', 'Total', 'Per person (about)'].map((h) => (
            <th
              key={h}
              className="border-b py-2 pr-3 text-[10.5px] font-extrabold uppercase tracking-[0.14em]"
              style={{ borderColor: C.lineStrong, color: C.goldInk }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {GROUP_SIZES.map((n) => {
          const total = GROUP_PRICE[n];
          const each = PER_PERSON[n];
          return (
            <tr key={n}>
              <td className="border-b py-2 pr-3 font-bold" style={{ borderColor: C.line, color: C.ink }}>
                {n}
              </td>
              <td className="border-b py-2 pr-3" style={{ borderColor: C.line, color: C.ink }}>
                {total === null ? (
                  <Ph>[to confirm]</Ph>
                ) : (
                  <>
                    <s className="mr-1.5" style={{ color: C.inkSoft }}>{inr(ANCHOR_PER_PERSON * n)}</s>
                    {inr(total)}
                  </>
                )}
              </td>
              <td className="border-b py-2 pr-3" style={{ borderColor: C.line, color: C.ink }}>
                {each === null ? (
                  <Ph>[to confirm]</Ph>
                ) : (
                  <>
                    <s className="mr-1.5" style={{ color: C.inkSoft }}>{inr(ANCHOR_PER_PERSON)}</s>
                    {inr(each)}
                  </>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: 'How far is Kaizen from North Goa?',
    a: (
      <>
        About 30 to 40 minutes from Calangute, Baga and Candolim. About 45 to 55 minutes from Anjuna,
        Vagator and Morjim.
      </>
    ),
  },
  {
    q: "I'm not fit at all. Is that okay?",
    a: 'Yes. Our trainers keep it at your level, whatever it is.',
  },
  {
    q: 'Is food included?',
    a: 'Yes. Brunch at the Kaizen café: smoothie bowl, sandwich and a drink. You choose the food there.',
  },
  {
    q: 'How do I pay?',
    a: (
      <>
        Not on this page. Request your morning, we call you, then you get a payment link on WhatsApp.
      </>
    ),
  },
  { q: 'Is GST included?', a: 'No, GST is added on top of the price.' },
  { q: 'What if plans change?', a: 'Cancel free up to 48 hours before.' },
  { q: "What if I don't enjoy it?", a: 'Stop after the first session and get a full refund.' },
  {
    q: 'How many of us can come, and what does it cost?',
    a: (
      <>
        Up to 7 in one booking. The more of you, the less each pays.
        <PriceTable />
      </>
    ),
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section className="px-4 py-14 sm:py-20 lg:py-24" style={{ background: C.canvas }}>
      <div className="flex justify-center">
        <SectionEyebrow text="QUICK ANSWERS" />
      </div>

      <ul
        className="mx-auto mt-8 max-w-[760px] overflow-hidden rounded-3xl"
        style={{ background: C.canvas, border: `1px solid ${C.line}` }}
      >
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          const id = `faq-${i}`;
          return (
            <li
              key={f.q}
              data-open={isOpen}
              className="kz-faq"
              style={{
                borderTop: i === 0 ? 'none' : `1px solid ${C.line}`,
                background: isOpen ? C.goldWash : 'transparent',
                boxShadow: isOpen ? `inset 3px 0 0 ${C.goldMid}` : 'none',
                transition: 'background 0.3s ease',
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-start gap-3 px-5 py-4 text-left sm:px-7 sm:py-5"
              >
                <span
                  className="mt-[3px] w-9 shrink-0 text-[11px] font-extrabold tabular-nums tracking-[0.1em]"
                  style={{ color: C.goldInk }}
                >
                  Q.{String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-[16px] font-bold leading-snug" style={{ color: C.ink }}>
                  {f.q}
                </span>
                <span
                  className="kz-faq-icon mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full"
                  style={{ flex: '0 0 24px', background: isOpen ? C.ink : C.goldPale }}
                >
                  <Plus
                    weight="bold"
                    className="block h-3 w-3"
                    style={{ color: isOpen ? C.canvas : C.ink }}
                  />
                </span>
              </button>
              <div id={id} role="region" className="kz-faq-a">
                <div>
                  <div
                    className="pb-5 pl-[68px] pr-5 text-[15px] leading-relaxed sm:pl-[76px] sm:pr-7"
                    style={{ color: C.inkSoft }}
                  >
                    {f.a}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

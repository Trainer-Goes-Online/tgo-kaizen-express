/**
 * 2 · Problem, per Atul's mockup. YESTERDAY is six photo cards on a clock,
 * TODAY is one wide coral card, then the WhatsApp ping and a navy close band.
 */
import { Bed, CalendarBlank, WhatsappLogo } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';

import { legoBrick } from './lego-style';
import { C, SectionHeading } from './shared';

const YESTERDAY = [
  { time: '10 AM', title: 'Scooty, again', body: '4 hours of sleep, off to Calangute anyway.', src: '/art/p2-scooty.webp' },
  { time: '12 PM', title: 'Water sports', body: "Parasailing, banana ride, jet ski. Everyone's sunburnt.", src: '/art/p2-water.webp' },
  { time: '4 PM', title: 'Lunch, finally', body: 'Fish thali at a shack. Breakfast? Skipped.', src: '/art/p2-lunch.webp' },
  { time: '6 PM', title: 'Chapora Fort', body: 'The Dil Chahta Hai photo, like every group before you.', src: '/art/p2-fort.webp' },
  { time: '11 PM', title: 'Night market, then out', body: 'Nobody wants to be the first one to leave.', src: '/art/p2-market.webp' },
  { time: '3 AM', title: 'Lights out', body: 'Feet aching, phone on 4%.', src: '/art/p2-3am.webp' },
];

const TAG_CUT = 'polygon(0 0, 100% 0, 92% 100%, 0 100%)';

function DayLabel({
  icon: Icon,
  label,
  note,
  coral = false,
}: {
  icon: typeof Bed;
  label: string;
  note: string;
  coral?: boolean;
}) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2">
      <span
        className="inline-flex items-center gap-2.5 rounded-l-2xl py-2.5 pl-4 pr-8 text-[14px] font-extrabold uppercase tracking-[0.18em] sm:text-[17px]"
        style={{
          background: coral ? C.coralInk : C.gold,
          color: coral ? '#fff' : C.ink,
          clipPath: TAG_CUT,
        }}
      >
        <Icon weight="bold" className="h-5 w-5 shrink-0" />
        {label}
      </span>
      <span
        className="font-display text-[15.5px] italic sm:text-[18px]"
        style={{ color: coral ? C.coralInk : C.ink }}
      >
        {note}
      </span>
      <span aria-hidden className="hidden h-px flex-1 sm:block" style={{ background: C.gold }} />
    </div>
  );
}

function Battery() {
  return (
    <span className="flex items-center gap-3" aria-label="Battery at 4%">
      <span
        className="relative inline-block h-8 w-[78px] rounded-md sm:h-9 sm:w-[88px]"
        style={{ border: `3px solid ${C.coralInk}` }}
      >
        <span className="absolute inset-y-1 left-1 w-2.5 rounded-sm" style={{ background: C.coralInk }} />
        <span
          className="absolute -right-[7px] top-1/2 h-3 w-1 -translate-y-1/2 rounded-r-sm"
          style={{ background: C.coralInk }}
        />
      </span>
      <span className="font-body text-[30px] font-extrabold sm:text-[36px]" style={{ color: C.coralInk }}>
        4%
      </span>
    </span>
  );
}

function Spark({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 40" className={`h-8 w-8 ${className}`} fill="none" stroke={C.goldMid} strokeWidth="2.5" strokeLinecap="round">
      <path d="M8 4l3 9M20 2v10M32 6l-5 8" />
    </svg>
  );
}

export default function Problem() {
  return (
    <section style={{ background: C.canvas }}>
      <div className="px-4 pb-14 pt-16 sm:pb-20 sm:pt-24">
        <SectionHeading eyebrow="BE HONEST. IS THIS YOU?">
          Your body&apos;s given up, <br className="hidden sm:block" />
          but <em className="italic" style={{ color: C.goldDeep }}>the holiday isn&apos;t over.</em>
        </SectionHeading>

        <div className="mx-auto mt-10 max-w-[1100px] sm:mt-12">
          <DayLabel icon={CalendarBlank} label="Yesterday" note="A packed Goa day. Fun, sun and zero breaks for your body." />

          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {YESTERDAY.map((t, i) => (
              <li
                key={t.time}
                data-lego=""
                className="lego-hover-sm flex overflow-hidden rounded-2xl"
                style={{
                  ...legoBrick(i, 95),
                  background: 'linear-gradient(180deg, #FFFDF8, #FBF4E8)',
                  border: `1px solid ${C.line}`,
                  boxShadow: '0 14px 30px -24px rgba(60,36,12,0.45)',
                }}
              >
                <span className="relative w-[118px] shrink-0 sm:w-[44%]">
                  <Image src={t.src} alt="" fill sizes="(min-width: 1024px) 160px, 140px" className="object-cover" />
                </span>
                <span className="min-w-0 px-4 py-3.5">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[11.5px] font-extrabold"
                    style={{ background: C.goldWash, color: C.ink }}
                  >
                    {t.time}
                  </span>
                  <span className="mt-1.5 block font-display text-[18px] font-bold leading-tight sm:text-[20px]" style={{ color: C.ink }}>
                    {t.title}
                  </span>
                  <span className="mt-1 block text-[13.5px] leading-snug" style={{ color: C.inkSoft }}>
                    {t.body}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-8">
            <DayLabel icon={Bed} label="Today" note="The inevitable crash." coral />
            <div
              data-lego=""
              className="grid overflow-hidden rounded-3xl md:grid-cols-[1.15fr_1fr]"
              style={{
                ...legoBrick(6, 95),
                background: C.coralBed,
                boxShadow: '0 24px 48px -32px rgba(184,68,71,0.55)',
              }}
            >
              <span className="relative block aspect-[16/9] md:aspect-auto md:min-h-[210px]">
                <Image src="/art/p2-bed.webp" alt="" fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
              </span>
              <div className="relative px-6 py-6 md:px-9 md:py-8">
                <Spark className="absolute right-6 top-4 md:right-14" />
                <span
                  className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.16em]"
                  style={{ color: C.coralInk }}
                >
                  <span className="inline-block h-2 w-2 rounded-full" style={{ background: C.coralInk }} />
                  Now
                </span>
                <div className="mt-2">
                  <Battery />
                </div>
                <p className="mt-2 font-display text-[36px] font-bold leading-none sm:text-[46px]" style={{ color: C.ink }}>
                  Stuck in bed.
                </p>
                <p className="mt-2.5 text-[15px] leading-snug sm:text-[17px]" style={{ color: C.ink }}>
                  Alarm snoozed thrice. You can&apos;t even get up.
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-[490px] text-center">
            <p className="text-[15.5px] italic sm:text-[17px]" style={{ color: C.ink }}>
              Meanwhile, on the WhatsApp group:
            </p>
            <div className="relative mt-3">
              <Spark className="absolute -right-3 -top-6 rotate-12" />
              <div
                className="flex items-start gap-3 rounded-2xl px-4 py-3.5 text-left sm:px-5"
                style={{ background: '#fff', border: `1px solid ${C.line}`, boxShadow: '0 18px 40px -24px rgba(31,50,92,0.4)' }}
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: '#25D366' }}>
                  <WhatsappLogo weight="fill" className="h-6 w-6 text-white" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-[15px] font-extrabold" style={{ color: C.ink }}>
                      Goa Trip
                    </span>
                    <span className="text-[12px]" style={{ color: C.inkSoft }}>
                      now
                    </span>
                  </span>
                  <span className="block text-[12.5px]" style={{ color: C.inkSoft }}>
                    Group chat · 8 members
                  </span>
                  <span className="mt-1 block font-display text-[19px] font-bold leading-snug sm:text-[22px]" style={{ color: C.ink }}>
                    &ldquo;So where are we going later?&rdquo;
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 py-12 text-center sm:py-16" style={{ background: C.navyDeep }}>
        <p
          className="mx-auto max-w-[760px] font-display text-[30px] font-bold leading-[1.12] sm:text-[44px]"
          style={{ color: '#fff', textWrap: 'balance' } as React.CSSProperties}
        >
          It&apos;s not you.{' '}
          <em className="italic" style={{ color: C.ctaGold }}>
            It&apos;s your itinerary.
          </em>
        </p>
        <span aria-hidden className="mx-auto mt-5 block h-[2px] w-14" style={{ background: C.goldMid }} />
        <p className="mx-auto mt-5 max-w-[620px] text-[16px] leading-relaxed sm:text-[18px]" style={{ color: C.onDark }}>
          Every hour got planned, except the one for your body.
        </p>
        <p className="mx-auto mt-1.5 max-w-[620px] text-[16px] font-bold leading-relaxed sm:text-[18px]" style={{ color: C.ctaGold }}>
          Give it one proper break, and you&apos;ll be back in the plan by evening.
        </p>
      </div>
    </section>
  );
}

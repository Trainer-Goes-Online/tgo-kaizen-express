/**
 * 1 · Hero. A Server Component: only the CTA hydrates.
 *
 * Stack, per Atul's mockup: wordmark, eyebrow, title, subhead, the 4-step
 * photo strip, the control line, the button, 3 trust points, the stats card.
 */
import {
  ArrowCounterClockwise,
  ArrowRight,
  Clock,
  FlowerLotus,
  ForkKnife,
  PersonSimpleRun,
  PersonSimpleTaiChi,
  SealCheck,
  Snowflake,
  Star,
  UsersThree,
} from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';

import BrandMark from './brand-mark';
import { BuilderButton } from './builder-trigger';
import { legoBrick, legoDelay } from './lego-style';
import { C, Ph } from './shared';

const FLOW = [
  { tag: '1 · CALM', icon: FlowerLotus, title: 'Sound healing or breathwork', src: '/art/hero-calm.webp', pos: '50% 35%' },
  { tag: '2 · MOVE', icon: PersonSimpleTaiChi, title: 'Yoga or Pilates', src: '/art/hero-move.webp', pos: '50% 40%' },
  {
    tag: '3 · RECOVER',
    icon: Snowflake,
    title: 'Ice bath, sauna, compression boots or red light',
    src: '/art/hero-recover.webp',
    pos: '50% 35%',
  },
  { tag: '4 · BRUNCH', icon: ForkKnife, title: 'Refuel at the Kaizen café', src: '/art/hero-refuel.webp', pos: '50% 35%' },
];

const SHADE = 'linear-gradient(180deg, rgba(60,36,12,0) 30%, rgba(60,36,12,0.55) 58%, rgba(52,30,10,0.9) 100%)';

function CardText({ tag, icon: Icon, title }: { tag: string; icon: typeof Star; title: string }) {
  return (
    <>
      <span className="block text-[10.5px] font-extrabold uppercase tracking-[0.2em] md:text-[12px]" style={{ color: C.onDark }}>
        {tag}
      </span>
      <Icon weight="light" className="mx-auto mt-1.5 h-6 w-6 md:h-8 md:w-8" style={{ color: C.onDark }} />
      <span
        className="mt-1.5 block text-[13.5px] font-bold leading-snug md:text-[16px]"
        style={{ color: '#fff', textShadow: '0 1px 8px rgba(0,0,0,0.35)', textWrap: 'balance' } as React.CSSProperties}
      >
        {title}
      </span>
    </>
  );
}

function BrushTag({ className = '' }: { className?: string }) {
  return (
    <span
      className={`inline-block px-6 py-3 text-center font-display text-[15px] italic leading-[1.2] md:text-[19px] ${className}`}
      style={{
        background: C.gold,
        color: C.ink,
        clipPath: 'polygon(3% 8%, 22% 0, 55% 5%, 84% 0, 100% 10%, 97% 52%, 100% 92%, 72% 100%, 40% 95%, 12% 100%, 0 88%, 3% 46%)',
      }}
    >
      Your 4-hour <strong className="font-semibold">wellness morning</strong>
      <br className="hidden md:block" /> at Kaizen
    </span>
  );
}

/* Phones: a 2x2 grid of photo cards. md up: one skewed strip, the outer
   cards pulled past the frame so its rounded edge clips them. */
function JourneyStrip() {
  return (
    <div className="relative mx-auto mt-8 max-w-[1120px] px-4 md:mt-14 md:px-8">
      <div className="mb-3 text-left md:hidden">
        <BrushTag className="-rotate-3" />
      </div>

      <ol className="grid grid-cols-2 gap-2.5 md:hidden">
        {FLOW.map((f, i) => (
          <li
            key={f.tag}
            data-lego=""
            className="relative aspect-[4/5] overflow-hidden rounded-2xl"
            style={{ ...legoBrick(i, 110), boxShadow: '0 14px 30px -20px rgba(60,36,12,0.6)' }}
          >
            <Image src={f.src} alt="" fill sizes="50vw" className="object-cover" style={{ objectPosition: f.pos }} />
            <span aria-hidden className="absolute inset-0" style={{ background: SHADE }} />
            <span className="absolute inset-x-0 bottom-0 px-2.5 pb-3.5 text-center">
              <CardText {...f} />
            </span>
          </li>
        ))}
      </ol>

      <div className="relative hidden md:block">
        <div className="absolute -left-3 -top-12 z-20 -rotate-[8deg]">
          <BrushTag />
        </div>
        <div
          className="rounded-[52px] p-2.5"
          style={{
            background: 'linear-gradient(180deg, #FFF8EC, #F6E8CF)',
            border: `1px solid ${C.gold}`,
            boxShadow: '0 30px 60px -36px rgba(120,80,30,0.55)',
          }}
        >
          <ol className="relative flex h-[340px] gap-2 overflow-hidden rounded-[44px]">
            {FLOW.map((f, i) => {
              const first = i === 0;
              const last = i === FLOW.length - 1;
              return (
                <li
                  key={f.tag}
                  className="relative flex-1 overflow-hidden rounded-[24px]"
                  style={{
                    transform: 'skewX(-9deg)',
                    marginLeft: first ? -44 : 0,
                    marginRight: last ? -44 : 0,
                  }}
                >
                  <span className="absolute inset-y-0 -inset-x-12" style={{ transform: 'skewX(9deg)' }}>
                    <Image
                      src={f.src}
                      alt=""
                      fill
                      sizes="(min-width: 1120px) 300px, 26vw"
                      priority={i < 2}
                      className="object-cover"
                      style={{ objectPosition: f.pos }}
                    />
                  </span>
                  <span aria-hidden className="absolute inset-0" style={{ background: SHADE }} />
                  <span
                    className={`absolute inset-x-0 bottom-0 pb-7 text-center ${first ? 'pl-14 pr-6' : last ? 'pl-6 pr-14' : 'px-6'}`}
                    style={{ transform: 'skewX(9deg)' }}
                  >
                    <CardText {...f} />
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {[1, 2, 3].map((n) => (
          <span
            key={n}
            aria-hidden
            className="absolute z-10 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
            style={{
              left: `${n * 25}%`,
              top: '58%',
              background: C.canvas,
              border: `1.5px solid ${C.goldMid}`,
              boxShadow: '0 6px 16px -8px rgba(60,36,12,0.6)',
            }}
          >
            <ArrowRight weight="bold" className="h-4 w-4" style={{ color: C.goldInk }} />
          </span>
        ))}
      </div>
    </div>
  );
}

const TRUST = [
  { icon: SealCheck, text: 'Certified Kaizen experts' },
  { icon: ArrowCounterClockwise, text: 'First-session money-back' },
  { icon: PersonSimpleRun, text: 'Any fitness level' },
];

const STATS = [
  { icon: Star, big: <Ph>[x.x]</Ph>, small: 'Google rating', weight: 'fill' as const },
  { icon: UsersThree, big: <Ph>[N]+</Ph>, small: 'Guests hosted', weight: 'regular' as const },
  { icon: FlowerLotus, big: '6', small: 'Wellness practices under one roof', weight: 'regular' as const },
  { icon: Clock, big: '4 hrs', small: "And you're done", weight: 'regular' as const },
];

export function Hero() {
  return (
    <section data-hero className="kz-stage pb-14 pt-1 md:pb-20">
      <div className="mx-auto flex max-w-[1180px] justify-center px-5 pb-2 pt-6 md:px-8">
        <BrandMark height={40} priority />
      </div>

      <div className="mx-auto max-w-[860px] px-5 pt-5 text-center md:px-8 lg:pt-8">
        <span
          className="inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] sm:px-5 sm:text-[12.5px]"
          style={{ background: 'rgba(255,253,248,0.8)', border: `1px solid ${C.lineStrong}`, color: C.ink }}
        >
          <span
            className="lego-pulse-dot inline-block h-2 w-2 shrink-0 rounded-full"
            style={{ background: C.coral, ['--dot-pulse' as string]: 'rgba(238,119,120,0.5)' }}
          />
          For people holidaying in Goa
        </span>

        <h1
          className="mx-auto mt-5 max-w-[760px] font-display text-[36px] font-bold leading-[1.06] tracking-[-0.01em] sm:text-[50px] lg:text-[62px]"
          style={{ color: C.ink, textWrap: 'balance' } as React.CSSProperties}
        >
          Day 3 in Goa and{' '}
          <em className="italic" style={{ color: C.goldDeep }}>
            too drained to vibe tonight?
          </em>
        </h1>

        <p
          className="mx-auto mt-5 max-w-[600px] text-[16px] leading-[1.6] sm:text-[18px]"
          style={{ color: C.ink }}
        >
          Your trip has plans for every night, but no time to recover.{' '}
          <span className="sm:block">
            One 4-hour morning at Kaizen, and you&apos;re fully charged again.
          </span>
        </p>
      </div>

      <JourneyStrip />

      <div className="mx-auto max-w-[1120px] px-5 text-center md:px-8">
        <p className="mx-auto mt-7 max-w-[520px] text-[15px] italic leading-relaxed sm:text-[17px]" style={{ color: C.ink }}>
          Make your morning your way. Choose as per your mood at every step.
        </p>

        <div className="mx-auto mt-5 flex max-w-[500px] justify-center">
          <BuilderButton breathe full />
        </div>

        <ul className="mx-auto mt-7 grid max-w-[820px] grid-cols-3 gap-2 sm:flex sm:justify-center sm:gap-0">
          {TRUST.map(({ icon: Icon, text }, idx) => (
            <li
              key={text}
              data-lego=""
              className="flex flex-col items-center gap-1.5 text-[12px] font-bold leading-snug sm:flex-row sm:gap-2.5 sm:px-7 sm:text-[14.5px]"
              style={{
                ...legoDelay(idx, 90),
                color: C.ink,
                borderLeft: idx ? `1px solid ${C.line}` : undefined,
              }}
            >
              <Icon weight="regular" className="h-6 w-6 shrink-0" style={{ color: C.goldInk }} />
              {text}
            </li>
          ))}
        </ul>

        <ul
          className="mx-auto mt-8 grid max-w-[1040px] grid-cols-2 gap-y-5 rounded-3xl px-4 py-6 text-left sm:px-8 lg:grid-cols-4 lg:gap-y-0"
          style={{
            background: 'rgba(255,253,248,0.85)',
            border: `1px solid ${C.line}`,
            boxShadow: '0 26px 54px -34px rgba(31,50,92,0.35)',
          }}
        >
          {STATS.map(({ icon: Icon, big, small, weight }, idx) => (
            <li
              key={small}
              data-lego=""
              className={`flex items-center gap-3 px-2 sm:px-4 ${idx ? 'lg:border-l' : ''}`}
              style={{ ...legoBrick(idx, 85), borderColor: C.line }}
            >
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full sm:h-12 sm:w-12"
                style={{ background: C.goldWash }}
              >
                <Icon weight={weight} className="h-5 w-5 sm:h-6 sm:w-6" style={{ color: C.goldInk }} />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block font-display text-[22px] font-semibold sm:text-[26px]" style={{ color: C.ink }}>
                  {big}
                </span>
                <span className="mt-0.5 block text-[12.5px] sm:text-[14px]" style={{ color: C.inkSoft }}>
                  {small}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

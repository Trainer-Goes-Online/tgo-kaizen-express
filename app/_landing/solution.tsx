/**
 * 3 · Solution, per Atul's mockup: a gold numbered rail down the left, each
 * step a photo and text pair that alternates sides on desktop, then a navy
 * close panel. Photos are stand-ins cut from the mockup; swap before ads.
 */
import { Snowflake, Stack, Sun, ThermometerHot } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';

import { legoDelay } from './lego-style';
import { C, SectionHeading } from './shared';

const RECOVER = [
  { icon: Snowflake, name: 'Ice bath', feel: 'One cold shock, then wide awake.' },
  { icon: ThermometerHot, name: 'Infrared sauna', feel: 'Warm, heavy, slow.' },
  { icon: Stack, name: 'Compression boots', feel: 'A firm squeeze, then easy legs.' },
  { icon: Sun, name: 'Red light therapy', feel: 'Lie back under a soft red glow.' },
];

const pick = 'mt-3 font-display text-[15px] font-semibold italic leading-snug sm:text-[16.5px]';
const body = 'mt-2 text-[15px] leading-relaxed sm:text-[16.5px]';
const title = 'font-display text-[23px] font-bold leading-tight sm:text-[30px]';

const STEPS: { label: string; src: string; pos?: string; text: React.ReactNode }[] = [
  {
    label: 'CALM',
    src: '/art/kz-s3-calm.webp',
    text: (
      <>
        <h3 className={title} style={{ color: C.ink }}>
          Sound healing or breathwork
        </h3>
        <p className={body} style={{ color: C.inkSoft }}>
          Singing bowls ring around you while you lie back and listen. Or a guide takes you through slow, easy
          breathing. Your head finally goes quiet after two days of non-stop plans.
        </p>
        <p className={pick} style={{ color: C.goldInk }}>
          Choose one: Sound healing or Breathwork.
        </p>
      </>
    ),
  },
  {
    label: 'MOVE',
    src: '/art/kz2-s3-move.webp',
    text: (
      <>
        <h3 className={title} style={{ color: C.ink }}>
          Yoga or Pilates
        </h3>
        <p className={body} style={{ color: C.inkSoft }}>
          Long stretches for a back and legs stiff from the scooty, or slow core work you feel in your middle. A
          trainer keeps it easy to follow. Any fitness level, even if you&apos;ve never tried either.
        </p>
        <p className={pick} style={{ color: C.goldInk }}>
          Choose one: Yoga or Pilates.
        </p>
      </>
    ),
  },
  {
    label: 'RECOVER',
    src: '/art/kz3-s3-recover.webp',
    text: (
      <>
        <h3 className={title} style={{ color: C.ink }}>
          Your pick to recover.
        </h3>
        <p className={body} style={{ color: C.inkSoft }}>
          Four options, one for you. Wake yourself up or settle down, as per your mood.
        </p>
        <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 sm:gap-x-6">
          {RECOVER.map(({ icon: Icon, name, feel }, i) => (
            <li
              key={name}
              className={`flex items-start gap-2.5 ${i % 2 ? 'border-l pl-4 sm:pl-6' : ''}`}
              style={{ borderColor: C.line }}
            >
              <Icon weight="light" className="mt-0.5 h-6 w-6 shrink-0 sm:h-7 sm:w-7" style={{ color: C.goldDeep }} />
              <span className="min-w-0">
                <span className="block text-[14px] font-extrabold leading-tight sm:text-[16px]" style={{ color: C.ink }}>
                  {name}
                </span>
                <span className="mt-0.5 block text-[13px] leading-snug sm:text-[14.5px]" style={{ color: C.inkSoft }}>
                  {feel}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p className={pick} style={{ color: C.goldInk }}>
          Ice bath and sauna are prepared in advance, so lock them in when you book.
        </p>
      </>
    ),
  },
  {
    label: 'REFUEL',
    src: '/art/kz-s3-refuel.webp',
    text: (
      <>
        <h3 className={title} style={{ color: C.ink }}>
          Brunch at the Kaizen café
        </h3>
        <p className={body} style={{ color: C.inkSoft }}>
          A smoothie bowl, a sandwich and a drink, all included.
        </p>
        <p className={pick} style={{ color: C.goldInk }}>
          Pick your flavours there, two options each, like mango or chocolate for the bowl.
        </p>
        <p className="mt-3 font-display text-[17px] italic sm:text-[19px]" style={{ color: C.ink }}>
          You finish full, not stuffed.
        </p>
      </>
    ),
  },
];

function Node({ n }: { n: number }) {
  return (
    <span
      className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-[16px] font-bold sm:h-12 sm:w-12 sm:text-[18px]"
      style={{
        background: 'radial-gradient(circle at 35% 30%, #FBE7BE, #EBC98D 70%)',
        color: C.ink,
        boxShadow: '0 6px 16px -8px rgba(138,100,36,0.7)',
      }}
    >
      {String(n).padStart(2, '0')}
    </span>
  );
}

export default function Solution() {
  return (
    <section className="px-4 py-14 sm:py-20 lg:py-24" style={{ background: 'linear-gradient(180deg, #FFFDF8, #FBF3E6)' }}>
      <SectionHeading
        eyebrow="HERE'S WHAT YOU GET"
        sub="Four parts, one after another. One option in each, as per your mood."
      >
        Your 4-hour morning at Kaizen,{' '}
        <em className="italic" style={{ color: C.goldDeep }}>
          start to finish.
        </em>
      </SectionHeading>

      <ol className="mx-auto mt-10 max-w-[1120px] sm:mt-14">
        {STEPS.map((s, i) => {
          const last = i === STEPS.length - 1;
          const photoFirst = i % 2 === 0;
          return (
            <li key={s.label} className="relative flex gap-4 lg:gap-0">
              {!last && (
                <span
                  aria-hidden
                  className="absolute bottom-0 left-[21px] top-6 w-[2px] sm:left-[23px]"
                  style={{ background: C.goldMid }}
                />
              )}

              <div className="flex shrink-0 items-start gap-4 lg:w-[210px]">
                <Node n={i + 1} />
                <span
                  className="mt-3 hidden text-[17px] font-extrabold tracking-[0.06em] lg:block"
                  style={{ color: C.ink }}
                >
                  {s.label}
                </span>
              </div>

              <div
                data-lego=""
                className={`min-w-0 flex-1 pb-9 sm:pb-10 ${i ? 'border-t pt-6 lg:pt-8' : 'pt-1'}`}
                style={{ ...legoDelay(0), borderColor: C.line }}
              >
                <span
                  className="mb-3 block text-[13px] font-extrabold tracking-[0.12em] lg:hidden"
                  style={{ color: C.ink }}
                >
                  {s.label}
                </span>
                <div className="grid items-center gap-5 lg:grid-cols-2 lg:gap-0">
                  <span
                    className={`relative block aspect-[16/9] overflow-hidden rounded-[22px] ${
                      photoFirst ? 'lg:order-1 lg:mr-8' : 'lg:order-2 lg:ml-8'
                    }`}
                    style={{ boxShadow: '0 18px 36px -24px rgba(60,36,12,0.55)' }}
                  >
                    <Image
                      src={s.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 420px, 90vw"
                      className="object-cover"
                      style={{ objectPosition: s.pos ?? '50% 50%' }}
                    />
                  </span>
                  <div
                    className={`${photoFirst ? 'lg:order-2 lg:border-l lg:pl-8' : 'lg:order-1 lg:border-r lg:pr-8'}`}
                    style={{ borderColor: C.gold }}
                  >
                    {s.text}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div
        data-lego=""
        className="mx-auto mt-4 max-w-[1140px] rounded-[28px] px-6 py-10 text-center sm:px-10 sm:py-12"
        style={{ background: C.navyDeep, boxShadow: '0 30px 60px -36px rgba(22,38,74,0.7)' }}
      >
        <p className="text-[16px] font-bold leading-relaxed sm:text-[19px]" style={{ color: C.onDark }}>
          Your group stays your group. No strangers unless you say yes.
        </p>
        <p className="mt-1 text-[15px] leading-relaxed sm:text-[17px]" style={{ color: C.onDarkMute }}>
          Can&apos;t decide? We&apos;ll help you choose on the call.
        </p>
        <span aria-hidden className="mx-auto mt-6 block h-[2px] w-14" style={{ background: C.goldMid }} />
        <p
          className="mt-6 font-display text-[28px] font-semibold leading-[1.15] sm:text-[42px]"
          style={{ color: '#fff', textWrap: 'balance' } as React.CSSProperties}
        >
          4 hours later, you leave{' '}
          <br className="hidden sm:block" />
          <em className="italic" style={{ color: C.ctaGold }}>
            light, fed and ready for the evening.
          </em>
        </p>
      </div>
    </section>
  );
}

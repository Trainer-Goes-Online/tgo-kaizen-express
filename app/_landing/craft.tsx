'use client';

/**
 * 5 · Craft your morning, per Atul's mockup: a navy band around step 1 of the
 * builder. Tapping a photo card opens the full builder with that pick made.
 */
import { WhatsappLogo } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';

import { PICK_STEPS } from './builder-data';
import { trackContact } from '@/lib/track';

import { WHATSAPP_NUMBER } from './offer';
import { openBuilder } from './builder-trigger';
import { legoDelay } from './lego-style';
import { C, SectionEyebrow } from './shared';

const STEP_1 = PICK_STEPS[0];

const OPTIONS = STEP_1.options.filter((o) => o.img);

export default function Craft() {
  return (
    <section
      className="px-4 py-14 sm:py-20 lg:py-24"
      style={{
        background: `linear-gradient(118deg, rgba(255,255,255,0.035) 0 22%, transparent 22% 64%, rgba(255,255,255,0.03) 64% 100%), ${C.navyDeep}`,
      }}
    >
      <div className="mx-auto max-w-[860px] text-center">
        <SectionEyebrow text="CRAFT YOUR MORNING" tone="dark" />
        <h2
          className="mt-5 font-display text-[clamp(30px,5vw,54px)] font-semibold leading-[1.1]"
          style={{ color: C.onDark, textWrap: 'balance' } as React.CSSProperties}
        >
          Choose what goes into{' '}
          <em className="italic" style={{ color: C.ctaGold }}>
            your 4 hours.
          </em>
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-[15.5px] leading-relaxed sm:text-[18px]" style={{ color: C.onDarkMute }}>
          Pick your calm, your move and your recovery in a few taps. Start right below.
        </p>
      </div>

      <div
        data-lego=""
        className="mx-auto mt-9 max-w-[1000px] rounded-[24px] px-4 py-6 sm:mt-11 sm:px-10 sm:py-9"
        style={{
          ...legoDelay(1),
          background: '#FBF6EC',
          boxShadow: '0 40px 80px -40px rgba(0,0,0,0.6)',
        }}
      >
        <div className="flex items-center justify-between text-[11.5px] font-extrabold uppercase tracking-[0.16em] sm:text-[14px]">
          <span style={{ color: C.goldInk }}>{STEP_1.tag}</span>
          <span className="font-semibold tracking-[0.1em]" style={{ color: C.inkSoft }}>
            1 / 4
          </span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full sm:h-2.5" style={{ background: '#E6DFD2' }} aria-hidden>
          <span className="block h-full w-1/4 rounded-full" style={{ background: C.goldDeep }} />
        </div>

        <h3
          className="mt-6 text-center font-display text-[24px] font-semibold leading-snug sm:mt-8 sm:text-[34px]"
          style={{ color: C.ink, textWrap: 'balance' } as React.CSSProperties}
        >
          {STEP_1.sub}
        </h3>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-6">
          {OPTIONS.map((o) => (
            <button
              key={o.name}
              type="button"
              onClick={() => openBuilder({ calm: o.name })}
              className="lego-press lego-hover-sm overflow-hidden rounded-2xl text-center"
              style={{ background: '#FDF9F1', border: `1px solid ${C.lineStrong}` }}
            >
              <span className="relative block aspect-[4/3] sm:aspect-[2/1]">
                <Image
                  src={o.img!}
                  alt=""
                  fill
                  sizes="(min-width: 1000px) 460px, 50vw"
                  className="object-cover"
                  style={{ objectPosition: o.pos ?? '50% 50%' }}
                />
              </span>
              <span className="block px-3 pb-4 pt-3 sm:px-6 sm:pb-6 sm:pt-5">
                <span className="block font-display text-[19px] font-semibold leading-tight sm:text-[28px]" style={{ color: C.ink }}>
                  {o.name}
                </span>
                <span className="mt-1.5 block text-[13px] leading-snug sm:text-[16.5px]" style={{ color: C.inkSoft }}>
                  {o.body}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <p className="mt-7 flex items-center justify-center gap-2 text-center text-[15px] sm:text-[17px]" style={{ color: C.onDark }}>
        <WhatsappLogo weight="regular" className="h-6 w-6 shrink-0" style={{ color: C.ctaGold }} />
        Rather talk first?{' '}
        {WHATSAPP_NUMBER ? (
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            onClick={trackContact}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline underline-offset-4"
            style={{ color: C.ctaGold }}
          >
            WhatsApp us.
          </a>
        ) : (
          <span className="font-bold underline underline-offset-4" style={{ color: C.ctaGold }}>
            WhatsApp us.
          </span>
        )}
      </p>
    </section>
  );
}

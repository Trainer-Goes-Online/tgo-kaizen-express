'use client';

/**
 * The docked CTA (page chrome), from tgo-ankita. On phones it is always on
 * screen; from md up it shows only between the hero and the last push, where
 * no other CTA is in view.
 */
import { ArrowRight, ShieldCheck } from '@phosphor-icons/react/dist/ssr';
import { useEffect, useState } from 'react';

import { openBuilder } from './builder-trigger';
import { CTA_LABEL } from './offer';
import { C } from './shared';

export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('[data-hero]');
    if (!hero) return;

    const state = { pastHero: false, atFinal: false };
    const apply = () => setShow(state.pastHero && !state.atFinal);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.target === hero) state.pastHero = !e.isIntersecting;
          else if (e.target.hasAttribute('data-final')) state.atFinal = e.isIntersecting;
        }
        apply();
      },
      { threshold: 0 },
    );

    io.observe(hero);
    /* The final section lives in the lazy chunk, so it may not exist yet. */
    let finalSeen = false;
    const findFinal = () => {
      const final = document.querySelector('[data-final]');
      if (final && !finalSeen) {
        finalSeen = true;
        io.observe(final);
      }
      return finalSeen;
    };
    const mo = new MutationObserver(() => {
      if (findFinal()) mo.disconnect();
    });
    if (!findFinal()) mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <>
      <div aria-hidden className="md:hidden" style={{ height: 'calc(96px + env(safe-area-inset-bottom))' }} />
      <div
        className={`fixed inset-x-0 bottom-0 z-50 transition-opacity duration-300 ${
          show ? 'opacity-100' : 'opacity-100 md:pointer-events-none md:opacity-0'
        }`}
        style={{
          background: 'rgba(255,253,248,0.94)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderTop: `1px solid ${C.lineStrong}`,
          boxShadow: '0 -12px 36px -24px rgba(31,50,92,0.42)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${C.goldMid}, transparent)` }}
        />

        <div className="mx-auto flex max-w-[1180px] flex-col items-stretch gap-1.5 px-4 py-2.5 sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-4 sm:px-8 sm:py-3">
          <button
            type="button"
            data-cta
            onClick={() => openBuilder()}
            className="lego-press cta-shimmer group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-center text-[15px] font-bold leading-tight sm:min-h-[52px] sm:px-8"
            style={{
              background: C.ctaGold,
              color: C.ink,
              boxShadow: '0 12px 26px -16px rgba(31,50,92,0.55)',
              ['--shimmer' as string]: 'rgba(255,255,255,0.55)',
            }}
          >
            <span className="inline-flex items-center gap-2">
              {CTA_LABEL}
              <ArrowRight
                weight="bold"
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </span>
          </button>
          <p
            className="flex items-center justify-center gap-1.5 text-[11.5px] font-medium sm:text-[13px]"
            style={{ color: C.inkSoft }}
          >
            <ShieldCheck weight="fill" className="h-3.5 w-3.5 shrink-0" style={{ color: C.coralInk }} />
            First session not for you? Full refund.
          </p>
        </div>
      </div>
    </>
  );
}

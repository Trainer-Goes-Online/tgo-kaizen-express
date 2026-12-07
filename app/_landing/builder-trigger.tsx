'use client';

import { ArrowRight } from '@phosphor-icons/react/dist/ssr';

import { CTA_LABEL, type GroupSize } from './offer';
import { C } from './shared';

export const BUILDER_EVENT = 'kz:open-builder';

export type BuilderPreset = {
  calm?: string;
  group?: GroupSize;
};

/* A window event rather than context, so the sections can stay Server
   Components and only the buttons hydrate. */
export function openBuilder(preset: BuilderPreset = {}) {
  window.dispatchEvent(new CustomEvent<BuilderPreset>(BUILDER_EVENT, { detail: preset }));
}

/**
 * The one CTA on the page: gold fill, navy label, shimmer. `breathe` belongs
 * to exactly one instance per screen (the hero's).
 */
export function BuilderButton({
  label = CTA_LABEL,
  preset,
  breathe = false,
  full = false,
  className = '',
}: {
  label?: string;
  preset?: BuilderPreset;
  breathe?: boolean;
  full?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      data-cta
      onClick={() => openBuilder(preset)}
      className={`lego-press cta-shimmer group inline-flex min-h-[58px] items-center justify-center gap-2.5 rounded-full px-8 py-4 font-body text-[16px] font-bold ${
        breathe ? 'cta-breath' : ''
      } ${full ? 'w-full' : 'w-full sm:w-auto'} ${className}`}
      style={{
        background: C.ctaGold,
        color: C.ink,
        boxShadow: '0 16px 34px -18px rgba(31,50,92,0.55)',
        ['--shimmer' as string]: 'rgba(255,255,255,0.55)',
      }}
    >
      <span className="inline-flex items-center gap-2.5">
        {label}
        <ArrowRight
          weight="bold"
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
        />
      </span>
    </button>
  );
}

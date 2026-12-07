/**
 * Kept out of the 'use client' module on purpose: a plain function exported
 * from a client module reaches a Server Component as a reference proxy, not a
 * function, and calling it fails during prerender.
 */

/** Per-item stagger. Capped so a long grid never waits a full second. */
export function legoDelay(index: number, step = 65, max = 8): React.CSSProperties {
  return { ['--lego-d' as string]: `${Math.min(index, max) * step}ms` };
}

/** Stagger plus an alternating tilt, so a row reads as separate pieces. */
export function legoBrick(index: number, step = 65, max = 8): React.CSSProperties {
  return {
    ...legoDelay(index, step, max),
    ['--lego-tilt' as string]: index % 2 === 0 ? '-1.5deg' : '1.5deg',
  };
}

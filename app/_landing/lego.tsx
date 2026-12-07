'use client';

/**
 * The entrance driver for the page-wide brick motion, mounted once from the
 * root layout. A section opts in purely with an attribute (see globals.css).
 *
 * The MutationObserver is there because the below-the-fold tree arrives in a
 * lazily imported chunk after this mounts. `lego-done` drops `animation: both`
 * when the entrance ends, which hands the transform back to :hover.
 */
import { useEffect } from 'react';

const SELECTOR = '[data-lego],[data-lego-loop],[data-lego-stud]';

export default function LegoObserver() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const seen = new WeakSet<Element>();

    const onEnd = (e: AnimationEvent) => {
      const el = e.currentTarget as HTMLElement;
      if (e.animationName.startsWith('lego-snap') || e.animationName === 'lego-stud') {
        el.classList.add('lego-done');
      }
    };

    const once = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('lego-in');
          once.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.14 },
    );

    const loop = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) {
            el.classList.add('lego-in');
          } else {
            // Clearing lego-done too is what re-arms the replay.
            el.classList.remove('lego-in', 'lego-done');
          }
        }
      },
      { rootMargin: '0px 0px -4% 0px', threshold: 0.1 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        el.addEventListener('animationend', onEnd);
        (el.hasAttribute('data-lego-loop') ? loop : once).observe(el);
      });
    };

    scan();

    let queued = 0;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = requestAnimationFrame(() => {
        queued = 0;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    /* Backstop: a fast fling or an anchor jump can outrun the observer, and a
       skipped piece would stay at opacity 0. Once scrolling settles, anything
       in the viewport without lego-in gets it. */
    let sweepTimer = 0;
    const sweep = () => {
      const h = window.innerHeight;
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.classList.contains('lego-in')) return;
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < h) el.classList.add('lego-in');
      });
    };
    const onScroll = () => {
      window.clearTimeout(sweepTimer);
      sweepTimer = window.setTimeout(sweep, 220);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      mo.disconnect();
      once.disconnect();
      loop.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(sweepTimer);
      if (queued) cancelAnimationFrame(queued);
      document
        .querySelectorAll<HTMLElement>(SELECTOR)
        .forEach((el) => el.removeEventListener('animationend', onEnd));
    };
  }, []);

  return null;
}

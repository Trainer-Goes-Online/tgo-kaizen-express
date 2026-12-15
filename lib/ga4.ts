'use client';

/**
 * GA4 events under GA4's recommended names, with value and currency, so the
 * built-in funnel and lead reports fill without custom setup. Failures are
 * swallowed: analytics must never throw into a click.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export type Ga4Item = {
  item_id: string;
  item_name: string;
  price: number;
  quantity: number;
};

type Money = { value: number; currency?: string; items?: Ga4Item[] };

function send(name: string, params: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
      return;
    }
    /* gtag.js has not finished loading. Queue onto dataLayer exactly as gtag
       itself would, by pushing the `arguments` object, so the tag replays the
       event when it initialises. Dropping it here instead would lose every
       event fired by an effect that beat the afterInteractive script, which is
       a race we would only notice as quietly missing top-of-funnel data. */
    window.dataLayer = window.dataLayer || [];
    function gtagShim() {
      // eslint-disable-next-line prefer-rest-params
      (window.dataLayer as unknown[]).push(arguments);
    }
    (gtagShim as (...args: unknown[]) => void)('event', name, params);
  } catch {
    /* never throw into a click */
  }
}

const money = (m: Money) => ({
  value: m.value,
  currency: m.currency ?? 'INR',
  ...(m.items && { items: m.items }),
});

export const ga4ViewItem = (m: Money) => send('view_item', money(m));
export const ga4BeginCheckout = (m: Money) => send('begin_checkout', money(m));
export const ga4GenerateLead = (m: Money) => send('generate_lead', money(m));
export const ga4Contact = () => send('contact', { method: 'whatsapp' });

/* Some events should fire once per browser rather than on every click. The
   flag is stamped BEFORE the call so a rapid double-click or a tab closed
   mid-navigation still dedupes. If gtag is missing we do NOT stamp, so the
   event stays pending for a properly configured session. */
export function once(key: string, fire: () => void) {
  if (typeof window === 'undefined') return;

  /* No window.gtag check here: Meta's ViewContent fires inside this callback
     and must not go dark when GA4 is missing. Per session, so a returning
     visitor still feeds retargeting. */
  const k = `kz_ga4_${key}`;
  try {
    const store = window.sessionStorage;
    if (store.getItem(k)) return;
    store.setItem(k, '1');
  } catch {
    /* private mode: fire anyway rather than lose the event */
  }
  fire();
}

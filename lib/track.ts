'use client';

import { collectSignals, readCookie } from '@/lib/client-signals';
import { ga4Contact, ga4GenerateLead, ga4ViewItem, once } from '@/lib/ga4';

/**
 * The one place the page records something. Each call fires the matching
 * standard event on both platforms: Meta through the CAPI route, GA4 by its
 * own recommended name.
 */

/* fbevents.js loads after hydration and writes _fbp then, so a mount-time
   event can beat it. Wait briefly for the cookie, and send anyway after the
   timeout: this can only add match quality, never lose an event. */
const FBP_POLL_MS = 100;
const FBP_TIMEOUT_MS = 2500;
const PIXEL_CONFIGURED = Boolean(process.env.NEXT_PUBLIC_META_PIXEL_ID);

function whenFbpReady(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (!PIXEL_CONFIGURED || readCookie('_fbp')) return Promise.resolve();
  return new Promise((resolve) => {
    let ticksLeft = Math.ceil(FBP_TIMEOUT_MS / FBP_POLL_MS);
    const tick = () => {
      if (readCookie('_fbp') || ticksLeft-- <= 0) return resolve();
      window.setTimeout(tick, FBP_POLL_MS);
    };
    window.setTimeout(tick, FBP_POLL_MS);
  });
}

type Extra = {
  value?: number;
  phone?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  country?: string;
  leadKey?: string;
};

/** Fire-and-forget: analytics must never block or fail a tap. */
function capi(eventName: string, extra: Extra = {}) {
  try {
    void fetch('/api/meta/event', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ eventName, ...collectSignals(), ...extra }),
      keepalive: true,
    });
  } catch {
    /* ignore */
  }
}

/** Landing page seen. Once per session. */
export function trackViewContent(value: number) {
  once('view_item', () => {
    ga4ViewItem({ value });
    void whenFbpReady().then(() => capi('ViewContent', { value }));
  });
}


/** A request was sent: the conversion this funnel exists for. */
export function trackLead({
  date,
  ...person
}: {
  firstName: string;
  lastName: string;
  email: string;
  /** Country code included, no plus. */
  phone: string;
  /** ISO 3166-1 alpha-2, from the form's country picker. */
  country: string;
  value: number;
  date: string;
}) {
  capi('Lead', { ...person, leadKey: date });
  ga4GenerateLead({ value: person.value });
}

/** A WhatsApp button was tapped. */
export function trackContact() {
  capi('Contact');
  ga4Contact();
}

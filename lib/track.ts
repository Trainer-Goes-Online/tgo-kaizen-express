'use client';

import { collectSignals, readCookie } from '@/lib/client-signals';
import { ga4BeginCheckout, ga4Contact, ga4GenerateLead, ga4ViewItem, once } from '@/lib/ga4';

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

/** Indian numbers are typed as 10 digits; Meta matches on the country code too. */
const e164 = (digits: string) => (digits.length === 10 ? `91${digits}` : digits);

/** Landing page seen. Once per session. */
export function trackViewContent(value: number) {
  once('view_item', () => {
    ga4ViewItem({ value });
    void whenFbpReady().then(() => capi('ViewContent', { value }));
  });
}

/** The builder opened. Once per session, so tapping three CTAs counts once. */
export function trackBuilderOpen(value: number) {
  once('begin_checkout', () => {
    ga4BeginCheckout({ value });
    void whenFbpReady().then(() => capi('InitiateCheckout', { value }));
  });
}

/** A request was sent: the conversion this funnel exists for. */
export function trackLead(p: { name: string; phoneDigits: string; value: number; date: string }) {
  const [firstName, ...rest] = p.name.trim().split(/\s+/);
  capi('Lead', {
    value: p.value,
    phone: e164(p.phoneDigits),
    firstName,
    lastName: rest.join(' ') || undefined,
    leadKey: p.date,
  });
  ga4GenerateLead({ value: p.value });
}

/** A WhatsApp button was tapped. */
export function trackContact() {
  capi('Contact');
  ga4Contact();
}

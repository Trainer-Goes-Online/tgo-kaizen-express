/**
 * Every figure on the page and in the builder comes from here, so the price
 * section, the builder and the FAQ table cannot disagree.
 *
 * null = Kaizen has not confirmed it yet. Anything rendering a null must show
 * a visible placeholder, never a guess.
 */

export const CTA_LABEL = 'Craft your wellness experience';

export const GROUP_SIZES = [1, 2, 3, 4, 5, 6, 7] as const;
export type GroupSize = (typeof GROUP_SIZES)[number];

/** Option A, agreed on the 30 Nov call. 7 is still owed by Kaizen. */
export const GROUP_PRICE: Record<GroupSize, number | null> = {
  1: 5999,
  2: 11499,
  3: 16499,
  4: 20999,
  5: 24999,
  6: 28499,
  7: null,
};

/** "About" per person, as the copy deck's FAQ table sets them. */
export const PER_PERSON: Record<GroupSize, number | null> = {
  1: 5999,
  2: 5750,
  3: 5500,
  4: 5250,
  5: 5000,
  6: 4750,
  7: null,
};

export const DEFAULT_GROUP: GroupSize = 2;

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

/* Digits only, with country code, e.g. 919876543210. Empty until Kaizen sends
   it; the WhatsApp button then renders inert with a placeholder beside it. */
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, '');

/* Where a finished request is POSTed as JSON (a Pabbly / Make / Zapier hook,
   or an API route). Empty means the request is NOT sent anywhere yet. */
export const REQUEST_ENDPOINT = process.env.NEXT_PUBLIC_REQUEST_ENDPOINT || '';

import { NextResponse } from 'next/server';

import { sendCapiEvent, sha256Hex, type SendableEvent } from '@/lib/meta-capi';
import { TRACKING, capiReady } from '@/lib/tracking-config';

/* Only reviewed names get through, so the route cannot be used to send
   arbitrary events into the dataset. */
const ALLOWED: SendableEvent[] = ['ViewContent', 'Lead', 'Contact'];

const str = (v: unknown) => (typeof v === 'string' && v ? v : undefined);

export async function POST(req: Request) {
  if (!capiReady()) return NextResponse.json({ ok: false, reason: 'capi-not-configured' });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, reason: 'bad-json' }, { status: 400 });
  }

  const eventName = String(body.eventName ?? '') as SendableEvent;
  if (!ALLOWED.includes(eventName)) {
    return NextResponse.json({ ok: false, reason: 'event-not-allowed' }, { status: 400 });
  }

  const phone = str(body.phone);
  const fbp = str(body.fbp);
  const externalId = str(body.externalId);
  const value = Number(body.value);

  /* Deterministic, so a double-fire inside Meta's 48h window collapses to one.
     A Lead is keyed on the phone number plus the chosen date, so the same
     person booking a second morning still counts. */
  const seed =
    eventName === 'Lead' && phone
      ? `${phone}|${str(body.leadKey) ?? ''}`
      : fbp || externalId || `${Date.now()}_${Math.random()}`;
  const eventId = sha256Hex(`${seed}|${eventName}`);

  const result = await sendCapiEvent({
    pixelId: TRACKING.pixelId,
    accessToken: TRACKING.accessToken,
    eventName,
    eventId,
    eventSourceUrl: str(body.eventSourceUrl) || TRACKING.siteUrl,
    user: {
      email: str(body.email),
      phone,
      firstName: str(body.firstName),
      lastName: str(body.lastName),
      /* Only the Lead carries a chosen country; earlier events have no form. */
      country: /^[a-z]{2}$/.test(str(body.country) ?? '') ? str(body.country) : 'in',
      externalId,
      fbc: str(body.fbc),
      fbp,
      clientIp: req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || undefined,
      clientUserAgent: req.headers.get('user-agent') ?? undefined,
    },
    valueRupees: Number.isFinite(value) && value > 0 ? value : 0,
    currency: 'INR',
    testEventCode: TRACKING.testEventCode || undefined,
  });

  return NextResponse.json({ ok: result.ok, eventName, eventId });
}

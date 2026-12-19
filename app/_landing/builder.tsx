'use client';

/**
 * The full-screen builder every CTA opens.
 *
 *   0 Calm · 1 Move · 2 Recover   one tap picks and auto-advances
 *   3 Your day                    day, group (live price), contact details, occasion
 *   4 Reveal                      their morning, their price, the promise, Request
 *   5 Thank-you                   WhatsApp us now
 *
 * Mounted once on the page and opened by a window event (./builder-trigger),
 * so any button anywhere can open it with a preset. State survives a close, so
 * a visitor who backs out mid-way picks up where they left; it resets only
 * after a finished request.
 */
import { ArrowLeft, ArrowRight, CaretDown, Check, WhatsappLogo, X } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

import BrandMark from './brand-mark';
import { DAY_TAG, NOT_SURE, PICK_STEPS, type PickStep } from './builder-data';
import { readAttribution } from '@/lib/attribution';
import { collectSignals } from '@/lib/client-signals';
import { trackContact, trackLead } from '@/lib/track';

import { BUILDER_EVENT, type BuilderPreset } from './builder-trigger';
import { COUNTRIES, subscriberDigits, validSubscriber } from './countries';
import {
  ANCHOR_PER_PERSON,
  CTA_LABEL,
  DEFAULT_GROUP,
  GROUP_PRICE,
  PER_PERSON,
  PABBLY_WEBHOOK_URL,
  WHATSAPP_NUMBER,
  inr,
  upcomingDates,
  type GroupSize,
} from './offer';
import { GroupPicker } from './price';
import { C, MediaPlaceholder, Ph } from './shared';

type Picks = Partial<Record<PickStep['key'], string>>;

const REVEAL = 4;
const DONE = 5;
const ADVANCE_MS = 420;

function CtaButton({
  children,
  onClick,
  disabled = false,
  type = 'button',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit';
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="kz-cta lego-press cta-shimmer group inline-flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-full px-8 font-body text-[16px] font-bold"
      style={{
        background: C.ctaGold,
        color: C.ink,
        boxShadow: '0 16px 34px -18px rgba(31,50,92,0.55)',
        ['--shimmer' as string]: 'rgba(255,255,255,0.55)',
      }}
    >
      <span className="inline-flex items-center gap-2.5">
        {children}
        <ArrowRight weight="bold" className="h-4 w-4 shrink-0" />
      </span>
    </button>
  );
}

function StepTag({ children }: { children: string }) {
  return (
    <p className="text-[11px] font-extrabold uppercase tracking-[0.16em]" style={{ color: C.goldInk }}>
      {children}
    </p>
  );
}

function Question({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 text-[15px] font-extrabold" style={{ color: C.ink }}>
      {children}
    </p>
  );
}

function PickScreen({
  step,
  value,
  onPick,
}: {
  step: PickStep;
  value?: string;
  onPick: (name: string) => void;
}) {
  return (
    <>
      <StepTag>{step.tag}</StepTag>
      <h2
        className="mt-2 font-display text-[clamp(28px,6vw,36px)] font-semibold leading-[1.1]"
        style={{ color: C.ink }}
      >
        {step.title}
      </h2>
      <p className="mt-2 text-[16px]" style={{ color: C.inkSoft }}>
        {step.sub}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {step.options.map((o) => {
          const unsure = !o.photo;
          const on = value === o.name;
          return (
            <button
              key={o.name}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(o.name)}
              className={`kz-opt ${
                unsure ? 'kz-opt-unsure col-span-2 items-center px-5 py-4' : 'flex-col p-2'
              }`}
            >
              <span className="kz-opt-check" aria-hidden>
                <Check weight="bold" className="h-3.5 w-3.5" />
              </span>
              {o.img ? (
                <span className="relative block aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={o.img}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 280px, 50vw"
                    className="object-cover"
                    style={{ objectPosition: o.pos ?? '50% 50%' }}
                  />
                </span>
              ) : (
                o.photo && <MediaPlaceholder ratio="4 / 3" label={o.photo} compact />
              )}
              <span className={unsure ? 'block pr-8' : 'block px-1.5 pb-2 pt-3'}>
                <span className="block text-[16px] font-extrabold leading-snug">{o.name}</span>
                <span className="mt-1 block text-[13.5px] leading-snug" style={{ color: C.inkSoft }}>
                  {o.body}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}

/** Says plainly that this flow is a free booking request, not a checkout. */
function FreeNote({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-bold"
      style={{ background: C.canvas, color: C.ink, border: `1px solid ${C.line}` }}
    >
      <Check weight="bold" className="h-3.5 w-3.5 shrink-0" style={{ color: C.goldDeep }} />
      {children}
    </p>
  );
}

function PromiseNote() {
  return (
    <div
      className="rounded-2xl px-4 py-3.5 text-[14px] leading-relaxed"
      style={{ border: `1.5px dashed ${C.coral}`, color: C.ink }}
    >
      <strong style={{ color: C.coralInk }}>First Session Promise:</strong> Didn&apos;t enjoy the first
      session? Get a full refund.
      <br />
      Plans changed? Cancel free up to 48 hours before.
    </div>
  );
}

export default function Builder() {
  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState(0);
  const [picks, setPicks] = useState<Picks>({});
  const [day, setDay] = useState<string | null>(null);
  const [group, setGroup] = useState<GroupSize>(DEFAULT_GROUP);
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const [email, setEmail] = useState('');
  const [iso, setIso] = useState<string>('in');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('');
  const [tried, setTried] = useState(false);
  const [busy, setBusy] = useState(false);

  const screenRef = useRef(screen);
  screenRef.current = screen;
  const advanceTimer = useRef(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const preset = (e as CustomEvent<BuilderPreset>).detail || {};
      returnFocus.current = document.activeElement as HTMLElement | null;
      window.clearTimeout(advanceTimer.current);

      if (screenRef.current === DONE) {
        setPicks({});
        setDay(null);
        setFirst('');
        setLast('');
        setEmail('');
        setIso('in');
        setPhone('');
        setOccasion('');
        setTried(false);
        setScreen(0);
      }
      if (preset.group) setGroup(preset.group);
      if (preset.calm) {
        const calm = preset.calm;
        setPicks((p) => ({ ...p, calm }));
        setScreen(1);
      }
      setOpen(true);
    };
    window.addEventListener(BUILDER_EVENT, onOpen);
    return () => window.removeEventListener(BUILDER_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const toFocus = returnFocus.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      toFocus?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [screen]);

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  const pick = (key: PickStep['key'], value: string) => {
    setPicks((p) => ({ ...p, [key]: value }));
    window.clearTimeout(advanceTimer.current);
    advanceTimer.current = window.setTimeout(() => setScreen((s) => Math.min(s + 1, 3)), ADVANCE_MS);
  };

  const back = () => {
    window.clearTimeout(advanceTimer.current);
    setScreen((s) => Math.max(0, s - 1));
  };

  const dial = COUNTRIES.find((c) => c.iso === iso)?.dial ?? '91';
  const digits = subscriberDigits(phone, iso, dial);
  const fullPhone = `${dial}${digits}`;
  const firstName = first.trim();
  const lastName = last.trim();
  const ok = {
    firstName: firstName.length > 0,
    lastName: lastName.length > 0,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
    phone: validSubscriber(digits, iso),
  };
  const missing = [
    !day && 'your day',
    !ok.firstName && 'your first name',
    !ok.lastName && 'your last name',
    !ok.email && 'your email',
    !ok.phone && 'your WhatsApp number',
  ].filter(Boolean);
  const total = GROUP_PRICE[group];
  const each = PER_PERSON[group];

  const request = async () => {
    if (busy) return;
    setBusy(true);
    const signals = collectSignals();
    const payload = {
      name: `${firstName} ${lastName}`,
      first_name: firstName,
      last_name: lastName,
      email: email.trim(),
      whatsapp: digits,
      phone: fullPhone,
      dial_code: `+${dial}`,
      country_code: iso.toUpperCase(),
      fbc: signals.fbc ?? '',
      fbp: signals.fbp ?? '',
      external_id: signals.externalId,
      day,
      group,
      total,
      calm: picks.calm ?? NOT_SURE,
      move: picks.move ?? NOT_SURE,
      recover: picks.recover ?? NOT_SURE,
      occasion: occasion.trim(),
      page: window.location.href,
      requestedAt: new Date().toISOString(),
      ...readAttribution(),
    };
    if (PABBLY_WEBHOOK_URL) {
      try {
        await fetch(PABBLY_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true,
        });
      } catch (err) {
        console.error('Kaizen request not delivered', err);
      }
    }
    trackLead({
      firstName,
      lastName,
      email: email.trim(),
      phone: fullPhone,
      country: iso,
      value: total ?? 0,
      date: day ?? '',
    });
    setBusy(false);
    setScreen(DONE);
  };

  if (!open) return null;

  const progress = screen >= 3 ? 1 : (screen + 1) / 4;
  const canGoBack = screen > 0 && screen < DONE;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={CTA_LABEL}
      tabIndex={-1}
      className="fixed inset-0 z-[80] flex flex-col outline-none"
      style={{ background: C.canvas }}
    >
      <header
        className="shrink-0 px-4 pb-3 pt-3 sm:px-6"
        style={{ background: C.canvas, borderBottom: `1px solid ${C.line}` }}
      >
        <div className="mx-auto flex max-w-[560px] items-center justify-between">
          <button
            type="button"
            onClick={back}
            aria-label="Back"
            className={`grid h-10 w-10 place-items-center rounded-full ${canGoBack ? '' : 'invisible'}`}
            style={{ border: `1px solid ${C.line}` }}
          >
            <ArrowLeft weight="bold" className="block h-4 w-4" style={{ color: C.ink }} />
          </button>
          <BrandMark height={26} />
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="grid h-10 w-10 place-items-center rounded-full"
            style={{ border: `1px solid ${C.line}` }}
          >
            <X weight="bold" className="block h-4 w-4" style={{ color: C.ink }} />
          </button>
        </div>
        <div className="mx-auto mt-3 max-w-[560px]">
          <div
            className="kz-progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
          >
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>
      </header>

      <div ref={bodyRef} className="flex-1 overflow-y-auto overscroll-contain">
        <div key={screen} className="kz-screen mx-auto max-w-[560px] px-5 pb-16 pt-7 sm:px-6">
          {screen < 3 && (
            <PickScreen
              step={PICK_STEPS[screen]}
              value={picks[PICK_STEPS[screen].key]}
              onPick={(v) => pick(PICK_STEPS[screen].key, v)}
            />
          )}

          {screen === 3 && (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                setTried(true);
                if (missing.length === 0) setScreen(REVEAL);
              }}
            >
              <StepTag>{DAY_TAG}</StepTag>
              <div className="mt-3">
                <FreeNote>Free to book · No payment now</FreeNote>
              </div>

              <div
                className="mt-4 rounded-3xl px-4 py-5 sm:px-6"
                style={{ background: C.canvasAlt, border: `1px solid ${C.line}` }}
              >
                <Question>When are you coming?</Question>
                <div
                  role="group"
                  aria-label="When are you coming?"
                  className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6"
                >
                  {upcomingDates().map((d) => (
                    <button
                      key={d.label}
                      type="button"
                      aria-pressed={day === d.label}
                      onClick={() => setDay(d.label)}
                      className="kz-chip min-w-[68px] flex-none flex-col !rounded-2xl !py-2 leading-tight"
                    >
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] opacity-70">{d.dow}</span>
                      <span>{d.dm}</span>
                    </button>
                  ))}
                </div>

                <div className="mt-6">
                  <Question>
                    How many of you?
                  </Question>
                  <div className="[&>div]:justify-start">
                    <GroupPicker value={group} onChange={setGroup} label="How many of you?" />
                  </div>
                  <div
                    className="mt-4 overflow-hidden rounded-2xl"
                    aria-live="polite"
                    style={{ background: C.canvas, border: `1px solid ${C.line}` }}
                  >
                    <div className="flex items-center justify-between gap-4 px-4 py-3.5">
                      <div className="min-w-0">
                        <p className="text-[14px] font-bold leading-tight" style={{ color: C.ink }}>
                          Estimated price
                        </p>
                        <p className="mt-0.5 text-[12.5px]" style={{ color: C.inkSoft }}>
                          for {group} {group === 1 ? 'person' : 'people'}
                        </p>
                      </div>
                      <p className="shrink-0 text-right tabular-nums">
                        {total !== null && (
                          <s className="mr-2 text-[13px] font-medium" style={{ color: C.inkSoft }}>
                            {inr(ANCHOR_PER_PERSON * group)}
                          </s>
                        )}
                        <span className="font-display text-[22px] font-semibold leading-none" style={{ color: C.ink }}>
                          {total === null ? <Ph>[to confirm]</Ph> : inr(total)}
                        </span>
                      </p>
                    </div>
                    <div
                      className="flex items-start gap-2 px-4 py-2.5"
                      style={{ background: C.goldWash, borderTop: `1px solid ${C.line}` }}
                    >
                      <Check weight="bold" className="mt-[3px] h-3.5 w-3.5 shrink-0" style={{ color: C.goldDeep }} />
                      <p className="text-[13px] font-semibold leading-snug" style={{ color: C.ink }}>
                        You don&apos;t pay anything now. Payment happens only after we call and confirm your booking.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      className="kz-field"
                      placeholder="First name"
                      aria-label="First name"
                      name="firstName"
                      autoComplete="given-name"
                      aria-invalid={(tried && !ok.firstName) || undefined}
                      value={first}
                      onChange={(e) => setFirst(e.target.value)}
                    />
                    <input
                      className="kz-field"
                      placeholder="Last name"
                      aria-label="Last name"
                      name="lastName"
                      autoComplete="family-name"
                      aria-invalid={(tried && !ok.lastName) || undefined}
                      value={last}
                      onChange={(e) => setLast(e.target.value)}
                    />
                  </div>
                  <input
                    className="kz-field"
                    placeholder="Email"
                    aria-label="Email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    aria-invalid={(tried && !ok.email) || undefined}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <div className="grid grid-cols-[112px_minmax(0,1fr)] gap-2.5">
                    {/* The native select sits invisibly over a short "IN +91" label. */}
                    <div className="relative">
                      <select
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer text-[16px] opacity-0"
                        aria-label="Country code"
                        name="country"
                        autoComplete="country"
                        value={iso}
                        onChange={(e) => setIso(e.target.value)}
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c.iso} value={c.iso}>
                            {c.label} (+{c.dial})
                          </option>
                        ))}
                      </select>
                      <span
                        aria-hidden
                        className="kz-field flex items-center justify-between !px-3 peer-focus:!border-[color:var(--ink)]"
                      >
                        {iso.toUpperCase()} +{dial}
                        <CaretDown weight="bold" className="h-3.5 w-3.5 shrink-0" />
                      </span>
                    </div>
                    <input
                      className="kz-field"
                      placeholder="WhatsApp number"
                      aria-label="WhatsApp number"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
                      maxLength={20}
                      aria-invalid={(tried && !ok.phone) || undefined}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <p className="-mt-0.5 mb-1 text-[12.5px]" style={{ color: C.inkSoft }}>
                    We&apos;ll only use this to plan your visit.
                  </p>
                  <input
                    className="kz-field"
                    placeholder="Any occasion? (optional) · Birthday, anniversary, girls' trip..."
                    aria-label="Any occasion? (optional)"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                  />
                </div>

                <div className="mt-6">
                  {tried && missing.length > 0 && (
                    <p role="alert" className="mb-3 text-[14px] font-semibold" style={{ color: C.coralInk }}>
                      Please check {missing.join(', ')}.
                    </p>
                  )}
                  <CtaButton type="submit">
                    Review my booking
                  </CtaButton>
                </div>
              </div>
            </form>
          )}

          {screen === REVEAL && (
            <div className="lego-in">
              <h2
                className="font-display text-[clamp(28px,6vw,36px)] font-semibold leading-[1.1]"
                style={{ color: C.ink }}
              >
                Here&apos;s your morning, <span style={{ color: C.goldDeep }}>{firstName}</span>
              </h2>

              <ul
                className="kz-ledger mt-6 rounded-3xl px-5"
                style={{ background: C.canvas, border: `1px solid ${C.line}` }}
              >
                {[
                  ...PICK_STEPS.map((s) => [s.row, picks[s.key] ?? NOT_SURE] as const),
                  ['Refuel', 'Brunch'] as const,
                ].map(([row, value]) => (
                  <li key={row} className="flex items-center justify-between gap-4 py-3.5">
                    <span className="text-[14px]" style={{ color: C.inkSoft }}>
                      {row}
                    </span>
                    <span className="text-right text-[15.5px] font-extrabold" style={{ color: C.ink }}>
                      {value}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-[15px] font-semibold" style={{ color: C.ink }}>
                {day} · {group} of you
              </p>

              <div
                className="mt-4 overflow-hidden rounded-3xl"
                style={{ background: C.goldWash, border: `1px solid ${C.lineStrong}` }}
              >
                <div className="px-5 pb-5 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <p
                      className="text-[11px] font-extrabold uppercase tracking-[0.16em]"
                      style={{ color: C.goldInk }}
                    >
                      Estimated total
                    </p>
                    {total !== null && (
                      <span
                        className="rounded-full px-3 py-1 text-[12px] font-bold"
                        style={{ background: C.canvas, color: C.goldDeep, border: `1px solid ${C.lineStrong}` }}
                      >
                        You save {inr(ANCHOR_PER_PERSON * group - total)}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-baseline gap-2.5 tabular-nums">
                    <span className="kz-price inline-block font-display text-[38px] font-semibold leading-none">
                      {total === null ? <Ph>[to confirm]</Ph> : <span className="kz-lit">{inr(total)}</span>}
                    </span>
                    {total !== null && (
                      <s className="text-[16px] font-medium" style={{ color: C.inkSoft }}>
                        {inr(ANCHOR_PER_PERSON * group)}
                      </s>
                    )}
                  </div>
                  <p className="mt-2 text-[13.5px]" style={{ color: C.inkSoft }}>
                    About {each === null ? <Ph>[to confirm]</Ph> : inr(each)} per person · + GST
                  </p>
                </div>
                <div
                  className="flex items-start gap-2.5 px-5 py-3.5"
                  style={{ background: C.canvas, borderTop: `1px solid ${C.lineStrong}` }}
                >
                  <Check weight="bold" className="mt-0.5 h-4 w-4 shrink-0" style={{ color: C.goldDeep }} />
                  <p className="text-[14px] font-semibold leading-snug" style={{ color: C.ink }}>
                    Nothing to pay today. You pay only after we call and confirm your booking.
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <PromiseNote />
              </div>

              <div className="mt-6">
                <CtaButton onClick={request} disabled={busy}>
                  Send my booking request
                </CtaButton>
                <p className="mt-3 text-center text-[13px] font-semibold" style={{ color: C.inkSoft }}>
                  Free · We&apos;ll call you to confirm
                </p>
              </div>
            </div>
          )}

          {screen === DONE && (
            <div className="pt-6 text-center">
              <div className="kz-seal" aria-hidden>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              </div>
              <h2
                className="font-display text-[clamp(28px,6vw,36px)] font-semibold leading-[1.1]"
                style={{ color: C.ink }}
              >
                Your request is in, <span style={{ color: C.goldDeep }}>{firstName}!</span>
              </h2>
              <p className="mt-4 text-[16px]" style={{ color: C.ink }}>
                We&apos;ll call you shortly.
              </p>
              <p className="mt-2 text-[16px]" style={{ color: C.inkSoft }}>
                Once you confirm, the payment link comes on WhatsApp.
              </p>

              <div
                className="mt-9 rounded-3xl px-5 py-6"
                style={{ background: C.canvasAlt, border: `1px solid ${C.line}` }}
              >
                <p className="text-[16px] font-extrabold" style={{ color: C.ink }}>
                  Can&apos;t wait? Message us now.
                </p>
                <div className="mt-4">
                  {WHATSAPP_NUMBER ? (
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      onClick={trackContact}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lego-press cta-shimmer inline-flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-full px-8 text-[16px] font-bold"
                      style={{
                        background: C.ctaGold,
                        color: C.ink,
                        boxShadow: '0 16px 34px -18px rgba(31,50,92,0.55)',
                        ['--shimmer' as string]: 'rgba(255,255,255,0.55)',
                      }}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <WhatsappLogo weight="fill" className="h-5 w-5 shrink-0" />
                        WhatsApp us now
                      </span>
                    </a>
                  ) : (
                    <>
                      <button
                        type="button"
                        aria-disabled="true"
                        className="inline-flex min-h-[58px] w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-full px-8 text-[16px] font-bold"
                        style={{ background: C.ctaGold, color: C.ink, opacity: 0.55 }}
                      >
                        <WhatsappLogo weight="fill" className="h-5 w-5 shrink-0" />
                        WhatsApp us now
                      </button>
                      <p className="mt-3 text-[12.5px]">
                        <Ph>[Kaizen WhatsApp number: set NEXT_PUBLIC_WHATSAPP_NUMBER]</Ph>
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

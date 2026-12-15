/**
 * 7 · Meet Kaizen, per Atul's reference. The facility video is the focal
 * object, then the under-one-roof grid, the track record, the founder card and
 * the address. Copy is NO-BRAINER's, verbatim.
 */
import { Coffee, FlowerLotus, Heartbeat, MapPin, Waveform } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';

import { BuilderButton } from './builder-trigger';
import FacilityVideo from './facility-video';
import { C, CtaNote, SectionHeading } from './shared';

const ROOF = [
  { icon: FlowerLotus, name: 'Pilates and yoga', detail: 'In-house trainers' },
  { icon: Heartbeat, name: 'Recovery', detail: 'All 4 therapies inside the studio' },
  { icon: Waveform, name: 'Sound healing', detail: 'A specialist who comes in for your session' },
  { icon: Coffee, name: 'Brunch', detail: 'The Kaizen café, same address' },
];

const RECORD = [
  { figure: '1+ year', label: 'Running Express Wellness' },
  { figure: '540+ women', label: "Supported on Kaizen's online 5-day reset" },
];

function Rule({ className = '' }: { className?: string }) {
  return <span aria-hidden className={`block h-px flex-1 ${className}`} style={{ background: C.lineStrong }} />;
}

export default function Meet() {
  return (
    <section className="px-4 py-14 sm:py-20 lg:py-24" style={{ background: C.canvasAlt }}>
      <SectionHeading
        eyebrow="MEET KAIZEN"
        sub={
          <>
            Kaizen is a wellness space in Goa, founded by Prerna.
            <br className="hidden sm:block" /> Certified experts in Pilates, yoga, breathwork, sound
            healing, nutrition and recovery work here together.
          </>
        }
      >
        A real studio. Its own team. <span style={{ color: C.goldDeep }}>Its own café.</span>
      </SectionHeading>

      <div className="mx-auto mt-10 max-w-[880px]">
        <div
          data-lego=""
          className="rounded-[26px] p-2"
          style={{ background: C.canvas, border: `1px solid ${C.lineStrong}`, boxShadow: '0 30px 60px -36px rgba(31,50,92,0.45)' }}
        >
          <FacilityVideo />
        </div>

        <p
          className="mx-auto mt-6 flex max-w-[760px] items-center gap-4 text-center text-[12px] font-bold uppercase tracking-[0.16em] sm:text-[13.5px]"
          style={{ color: C.goldInk }}
        >
          <Rule />
          Take a look inside before you book.
          <Rule />
        </p>

        <h3
          className="mt-10 text-center font-display text-[26px] font-semibold leading-tight sm:text-[36px]"
          style={{ color: C.ink }}
        >
          What&apos;s under one roof
        </h3>
        <ul data-lego="" className="mx-auto mt-6 grid max-w-[820px] sm:grid-cols-2">
          {ROOF.map(({ icon: Icon, name, detail }, i) => (
            <li
              key={name}
              className={`flex items-center gap-4 py-4 sm:px-6 sm:py-5 ${i ? 'border-t' : ''} ${
                i === 1 ? 'sm:border-t-0' : ''
              } ${i % 2 === 0 ? 'sm:border-r' : ''}`}
              style={{ borderColor: C.line }}
            >
              <Icon weight="light" className="h-10 w-10 shrink-0 sm:h-11 sm:w-11" style={{ color: C.goldInk }} />
              <span className="min-w-0">
                <span className="block font-display text-[19px] font-semibold leading-tight sm:text-[21px]" style={{ color: C.ink }}>
                  {name}
                </span>
                <span className="mt-1 block text-[14px] leading-snug sm:text-[15px]" style={{ color: C.inkSoft }}>
                  {detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <p
          className="mt-6 text-center font-display text-[18px] font-medium italic sm:text-[20px]"
          style={{ color: C.ink }}
        >
          No cab between steps. One morning, one place.
        </p>

        <Rule className="mt-10 sm:mt-12" />

        <h3
          className="mt-10 text-center font-display text-[26px] font-semibold leading-tight sm:mt-12 sm:text-[36px]"
          style={{ color: C.ink }}
        >
          Not a holiday pop-up.
        </h3>
        <div data-lego="" className="mx-auto mt-6 grid max-w-[760px] grid-cols-2">
          {RECORD.map((r, i) => (
            <div
              key={r.figure}
              className={`px-2 text-center sm:px-6 ${i ? 'border-l' : ''}`}
              style={{ borderColor: C.line }}
            >
              <p
                className="font-display text-[30px] font-semibold leading-none tabular-nums sm:text-[48px]"
                style={{ color: C.goldDeep }}
              >
                {r.figure}
              </p>
              <p className="mt-2.5 text-[13.5px] leading-snug sm:text-[16px]" style={{ color: C.inkSoft }}>
                {r.label}
              </p>
            </div>
          ))}
        </div>

        <div
          data-lego=""
          className="mx-auto mt-10 flex max-w-[860px] items-center gap-4 rounded-[28px] px-4 py-5 sm:mt-12 sm:gap-8 sm:px-12 sm:py-6"
          style={{ background: C.goldPale, border: `1px solid ${C.line}` }}
        >
          <span className="relative block aspect-square w-20 shrink-0 overflow-hidden rounded-full sm:w-28">
            <Image src="/art/prerna.webp" alt="Prerna, founder of Kaizen" fill sizes="112px" className="object-cover" />
          </span>
          <span aria-hidden className="block w-px self-stretch" style={{ background: C.goldMid }} />
          <div className="min-w-0">
            <p className="font-display text-[17px] italic leading-snug sm:text-[22px]" style={{ color: C.ink }}>
              &ldquo;Goa has a plan for every night. Kaizen Express is the morning after: one place, four hours, and
              you&apos;re back in the plan by evening.&rdquo;
            </p>
            <p className="mt-2 text-[14.5px] font-bold sm:text-[16px]" style={{ color: C.ink }}>
              Prerna, Founder, Kaizen
            </p>
            <p className="text-[13.5px] sm:text-[15px]" style={{ color: C.inkSoft }}>
              MBA, ISB Hyderabad
            </p>
          </div>
        </div>

        <p
          className="mt-7 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[14.5px] sm:text-[16px]"
          style={{ color: C.ink }}
        >
          <MapPin weight="fill" className="h-5 w-5" style={{ color: C.goldDeep }} />
          Unit No. G1, Ground Floor, Magsons Towers, 707, Dayanand Bandodkar Marg, Miramar, Panaji, Goa 403001 ·{' '}
          <a
            href="https://www.google.com/maps/search/?api=1&query=Magsons%20Towers%2C%20Dayanand%20Bandodkar%20Marg%2C%20Miramar%2C%20Panaji%2C%20Goa%20403001"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            Open in Google Maps
          </a>
        </p>

        <div className="mx-auto mt-8 flex max-w-[480px] flex-col items-center">
          <BuilderButton />
          <CtaNote
            className="mt-3.5"
            text="Full refund if you don't enjoy your first session. Free cancel up to 48 hrs."
          />
        </div>
      </div>
    </section>
  );
}

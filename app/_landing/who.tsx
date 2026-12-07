/**
 * 4 · Who it's for, per Atul's mockup: four trip types in a ruled 2x2, no
 * card boxes. One column on phones.
 */
import { Compass, Heart, Sparkle, UsersThree } from '@phosphor-icons/react/dist/ssr';

import { legoBrick } from './lego-style';
import { C, SectionHeading } from './shared';

const TRIPS = [
  { icon: UsersThree, title: "Friends' trips", body: "Day 3. Everyone's tired, and tonight's plans are already made." },
  { icon: Heart, title: 'Couples and anniversaries', body: 'A slow morning for two before your evening out.' },
  { icon: Sparkle, title: "Girls' trips", body: 'Finally, one thing the whole group says yes to.' },
  { icon: Compass, title: 'Something new in Goa', body: 'Done the beaches and shacks? Try sound healing, then an ice bath.' },
];

const ROWS = [TRIPS.slice(0, 2), TRIPS.slice(2, 4)];

export default function Who() {
  return (
    <section className="px-4 py-14 sm:py-20 lg:py-24" style={{ background: C.canvas }}>
      <SectionHeading
        eyebrow="WHO COMES TO KAIZEN"
        sub="Coming as friends, a couple or a girls' group? Book one morning for up to 7 of you."
      >
        Made for <span style={{ color: C.goldDeep }}>every kind of Goa trip.</span>
      </SectionHeading>

      <div className="mx-auto mt-10 max-w-[1080px] sm:mt-14">
        {ROWS.map((row, r) => (
          <ul
            key={r}
            className="grid sm:grid-cols-2"
            style={{ borderTop: r ? `1px solid ${C.line}` : undefined }}
          >
            {row.map(({ icon: Icon, title, body }, c) => {
              const idx = r * 2 + c;
              return (
                <li
                  key={title}
                  data-lego=""
                  className={`relative flex items-start gap-4 py-6 sm:gap-6 sm:px-6 sm:py-9 lg:px-10 ${
                    c ? 'border-t sm:border-t-0' : ''
                  }`}
                  style={{ ...legoBrick(idx), borderColor: C.line }}
                >
                  {c === 1 && (
                    <span aria-hidden className="absolute bottom-6 left-0 top-6 hidden w-px sm:block" style={{ background: C.line }} />
                  )}
                  <span
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl sm:h-[72px] sm:w-[72px] sm:rounded-3xl"
                    style={{ background: '#FBF3E6' }}
                  >
                    <Icon weight="light" className="h-7 w-7 sm:h-9 sm:w-9" style={{ color: C.goldDeep }} />
                  </span>
                  <div className="min-w-0">
                    <h3
                      className="font-display text-[21px] font-bold leading-tight sm:text-[27px]"
                      style={{ color: C.ink }}
                    >
                      {title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed sm:text-[17px]" style={{ color: C.inkSoft }}>
                      {body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </section>
  );
}

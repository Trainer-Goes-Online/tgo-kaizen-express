'use client';

import { Play } from '@phosphor-icons/react/dist/ssr';
import { useState } from 'react';

import { asset } from './asset-version';
import { C } from './shared';

/* All vertical (9:16). Only one clip is titled with a name on Vimeo, so the rest
   run unnamed. Every id needs its poster at /art/testimonials/<id>.jpg. */
const TESTIMONIALS: { id: string; name?: string }[] = [
  { id: '1253166098' },
  { id: '1253166096', name: 'Nyeree' },
  { id: '1253166095' },
  { id: '1253166097' },
  { id: '1253166108' },
  { id: '1253166111' },
  { id: '1253166113' },
  { id: '1253166115' },
  { id: '1253166125' },
  { id: '1253166133' },
];

/* Posters, not players: only the clicked card mounts a Vimeo iframe. The track
   is rendered twice for a seamless -50% loop, so the key carries the copy index
   and only the instance actually clicked starts playing. */
export default function TestimonialRail() {
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  return (
    <div
      className="kz-rail mt-10"
      data-playing={playingKey ? 'true' : 'false'}
      role="region"
      aria-label="Video testimonials from guests"
    >
      <div className="kz-rail-track">
        {[0, 1].map((copy) =>
          TESTIMONIALS.map((t) => {
            const key = `${copy}-${t.id}`;
            const label = t.name ? `${t.name}'s` : 'a guest';
            return (
              <article
                key={key}
                aria-hidden={copy === 1 ? true : undefined}
                className="w-[220px] shrink-0 rounded-3xl p-2.5 sm:w-[256px]"
                style={{
                  background: C.canvas,
                  border: `1px solid ${C.line}`,
                  boxShadow: '0 18px 40px -28px rgba(31,50,92,0.3)',
                }}
              >
                <div
                  className="relative aspect-[9/16] overflow-hidden rounded-2xl"
                  style={{ background: C.canvasAlt }}
                >
                  {playingKey === key ? (
                    <iframe
                      src={`https://player.vimeo.com/video/${t.id}?dnt=1&autoplay=1&title=0&byline=0&portrait=0`}
                      title={`Kaizen Express Wellness, video from ${label}`}
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingKey(key)}
                      className="group absolute inset-0 h-full w-full cursor-pointer"
                      aria-label={`Play video from ${label}`}
                      tabIndex={copy === 1 ? -1 : undefined}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={asset(`/art/testimonials/${t.id}.jpg`)}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <span
                        aria-hidden
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(22,38,74,0.05) 0%, rgba(22,38,74,0.06) 55%, rgba(22,38,74,0.45) 100%)',
                        }}
                      />
                      <span
                        aria-hidden
                        className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-transform duration-300 group-hover:scale-105"
                        style={{ background: C.canvas, boxShadow: '0 10px 26px -10px rgba(22,38,74,0.55)' }}
                      >
                        <Play weight="fill" className="h-5 w-5 translate-x-[1px]" style={{ color: C.ink }} />
                      </span>
                    </button>
                  )}
                </div>
                {t.name && (
                  <p
                    className="px-2 pb-1 pt-3 text-center text-[11px] font-bold uppercase tracking-[0.14em]"
                    style={{ color: C.inkSoft }}
                  >
                    {t.name}
                  </p>
                )}
              </article>
            );
          }),
        )}
      </div>
    </div>
  );
}

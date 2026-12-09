'use client';

import { useEffect, useState } from 'react';

/* The same 15-second clip is cut in four ratios on Vimeo (1:1 1253166785,
   9:16 1253166786 unused here). Phones get the 4:5 cut, wider screens the 16:9,
   chosen after mount so only one player ever loads. */
const WIDE = '1253166782';
const PORTRAIT = '1253166784';

export default function FacilityVideo() {
  const [id, setId] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const pick = () => setId(mq.matches ? WIDE : PORTRAIT);
    pick();
    mq.addEventListener('change', pick);
    return () => mq.removeEventListener('change', pick);
  }, []);

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] sm:aspect-video">
      {id && (
        <iframe
          key={id}
          src={`https://player.vimeo.com/video/${id}?dnt=1&title=0&byline=0&portrait=0`}
          title="Inside Kaizen, Goa"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
          className="absolute inset-0 h-full w-full border-0"
        />
      )}
    </div>
  );
}

'use client';

import { useEffect } from 'react';

import { GROUP_PRICE } from '@/app/_landing/offer';
import { trackViewContent } from '@/lib/track';

/** ViewContent on landing, valued at the one-person price. */
export default function FunnelTracker() {
  useEffect(() => {
    trackViewContent(GROUP_PRICE[1] ?? 0);
  }, []);
  return null;
}

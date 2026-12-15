'use client';

import Script from 'next/script';
import { useEffect } from 'react';

import { captureAttribution } from '@/lib/attribution';
import { captureFbclid } from '@/lib/client-signals';

/**
 * The Meta pixel base code and the one browser-side event: PageView. Every
 * other event goes server-side through /api/meta/event, so Meta counts each
 * one once. Renders nothing without the pixel id.
 */
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '';

export default function MetaPixel() {
  /* Runs before the PIXEL_ID guard so attribution survives a missing pixel
     id. captureFbclid writes Meta's _fbc cookie from the url, as the pixel
     would; captureAttribution stores the UTMs for the lead record. */
  useEffect(() => {
    captureFbclid();
    captureAttribution();
  }, []);

  if (!PIXEL_ID) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          alt=""
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}

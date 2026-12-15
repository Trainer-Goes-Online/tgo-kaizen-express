'use client';

import Script from 'next/script';

/**
 * The GA4 base tag and the Microsoft Clarity tag, driven by env. Each renders
 * nothing without its id.
 *
 * The Clarity Script id must be "ms-clarity", never "clarity": an element id
 * becomes a named global, so id="clarity" makes window.clarity a script
 * element, the snippet skips creating its queue, and the tag dies on
 * "a[c] is not a function" with an empty dashboard.
 */
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || 'G-ZC139QGK7J';
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID || 'y7urgrixhg';

export default function Analytics() {
  return (
    <>
      {GA4_ID && (
        <>
          <Script
            id="ga4-src"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=window.gtag||gtag;
gtag('js', new Date());
gtag('config', '${GA4_ID}');`}
          </Script>
        </>
      )}

      {CLARITY_ID && (
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,'clarity','script','${CLARITY_ID}');`}
        </Script>
      )}
    </>
  );
}

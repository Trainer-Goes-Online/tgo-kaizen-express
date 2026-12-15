import type { Metadata, Viewport } from 'next';
import { Fraunces, Manrope } from 'next/font/google';

import Analytics from '@/components/Analytics';
import MetaPixel from '@/components/MetaPixel';

import LegoObserver from './_landing/lego';
import './globals.css';

/* Both families are variable-only, so no `weight` array: next/font rejects one
   and loads the whole wght axis without it. */
const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const TITLE = 'Kaizen Express Wellness';
const DESCRIPTION =
  "Your trip has plans for every night, but no time to recover. One 4-hour morning at Kaizen, and you're fully charged again.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    title: TITLE,
    description: DESCRIPTION,
    siteName: 'Kaizen',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#FFFDF8',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        {/* Marks the document JS-capable before first paint, so reveals only
            hide content when JS is there to reveal it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('bw-js')",
          }}
        />
        <LegoObserver />
        {children}
        <MetaPixel />
        <Analytics />
      </body>
    </html>
  );
}

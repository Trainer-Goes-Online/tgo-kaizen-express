/**
 * Palette and the framer-free leaf components, safe to import from Server
 * Components. From tgo-kaizan's shared.tsx: C, SectionEyebrow, SectionHeading,
 * CtaNote, Art and MediaPlaceholder are unchanged in anatomy. PriceAnchor and
 * DiscountBadge are dropped (this offer has no confirmed anchor price), and the
 * CTA lives in ./builder-trigger because every button here opens the builder.
 */
import { ImageSquare, ShieldCheck } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';

export const C = {
  canvas: '#FFFDF8',
  canvasAlt: '#F6F4F1',
  navyDeep: '#16264A',

  ink: '#1F325C',
  inkSoft: '#5A6786',
  onDark: '#FDF9F1',
  onDarkMute: 'rgba(253,249,241,0.74)',

  /* goldDeep clears 3:1 only: headline highlight, large text. goldInk for
     anything at label or body size. */
  gold: '#F2DDB6',
  goldPale: '#F2F1EE',
  goldWash: '#F9F0DE',
  goldMid: '#D9B571',
  goldDeep: '#A87C33',
  goldInk: '#8A6424',
  ctaGold: '#EBC98D',

  coral: '#EE7778',
  coralBed: '#FDECEA',
  coralInk: '#B84447',

  navyBed: '#EDF1F8',

  line: '#E7E4DF',
  lineStrong: '#D6D2CB',
} as const;

/** Eyebrows are ALWAYS uppercase. */
export function SectionEyebrow({
  text,
  tone = 'gold',
}: {
  text: string;
  tone?: 'gold' | 'coral' | 'dark';
}) {
  const coral = tone === 'coral';
  const dark = tone === 'dark';
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em]"
      style={{
        background: dark ? 'transparent' : coral ? C.canvas : C.goldWash,
        border: `1px solid ${dark ? C.goldMid : C.gold}`,
        color: dark ? C.onDark : coral ? C.coralInk : C.goldInk,
      }}
    >
      <span
        className="lego-pulse-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full"
        style={{
          background: C.coral,
          ['--dot-pulse' as string]: 'rgba(238,119,120,0.5)',
        }}
      />
      {text}
    </span>
  );
}

/** Masthead: eyebrow, display headline with one lit phrase, deck. */
export function SectionHeading({
  eyebrow,
  children,
  sub,
}: {
  eyebrow?: string;
  children?: React.ReactNode;
  sub?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-[820px] px-1 text-center">
      {eyebrow && (
        <div className={`flex justify-center ${children ? 'mb-5' : ''}`}>
          <SectionEyebrow text={eyebrow} />
        </div>
      )}
      {children && (
        <h2
          className="font-display text-[clamp(28px,4.4vw,46px)] font-semibold leading-[1.14]"
          style={{ color: C.ink, textWrap: 'balance' } as React.CSSProperties}
        >
          {children}
        </h2>
      )}
      {sub && (
        <p
          className="mx-auto mt-5 max-w-[660px] text-[15.5px] leading-relaxed sm:text-[16.5px]"
          style={{ color: C.inkSoft }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

/** The reassurance line, welded under a button. The shield always comes with it. */
export function CtaNote({
  text,
  onDark = false,
  className = '',
  size = 'md',
  icon = true,
}: {
  text: React.ReactNode;
  onDark?: boolean;
  className?: string;
  size?: 'sm' | 'md';
  icon?: boolean;
}) {
  const sm = size === 'sm';
  return (
    <p
      className={`flex items-center justify-center gap-1.5 text-center font-medium ${
        sm ? 'text-[11.5px]' : 'text-[13.5px]'
      } ${className}`}
      style={{ color: onDark ? C.onDarkMute : C.inkSoft }}
    >
      {icon && (
        <ShieldCheck
          weight="fill"
          className={sm ? 'h-3 w-3 shrink-0' : 'h-4 w-4 shrink-0'}
          style={{ color: onDark ? C.coral : C.coralInk }}
        />
      )}
      <span>{text}</span>
    </p>
  );
}

/** A fact Kaizen still owes. Rendered loud so it can never pass for copy. */
export function Ph({ children }: { children: React.ReactNode }) {
  return <span className="kz-ph">{children}</span>;
}

/** A supplied image in the slot a MediaPlaceholder held. Same API. */
export function Art({
  src,
  alt,
  ratio = '1 / 1',
  className = '',
  sizes = '(min-width: 1024px) 33vw, 100vw',
  priority = false,
}: {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl ${className}`} style={{ aspectRatio: ratio }}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

/**
 * A reserved slot for a real Kaizen photo or video that has not arrived.
 * Holds the real aspect ratio so nothing reflows when it lands, and the label
 * says what belongs there.
 */
export function MediaPlaceholder({
  ratio = '16 / 10',
  label,
  className = '',
  compact = false,
}: {
  ratio?: string;
  label: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-1.5 overflow-hidden ${
        compact ? 'rounded-xl' : 'rounded-2xl'
      } ${className}`}
      style={{
        aspectRatio: ratio,
        background: `repeating-linear-gradient(135deg, ${C.goldPale} 0px, ${C.goldPale} 10px, ${C.canvas} 10px, ${C.canvas} 20px)`,
        border: `1px dashed ${C.lineStrong}`,
      }}
      role="img"
      aria-label={`${label}, to be supplied`}
    >
      <ImageSquare
        weight="duotone"
        className={compact ? 'h-5 w-5' : 'h-6 w-6'}
        style={{ color: C.goldInk }}
      />
      <span
        className={`px-2 text-center font-bold uppercase leading-tight ${
          compact ? 'text-[9px] tracking-[0.1em]' : 'text-[10px] tracking-[0.14em]'
        }`}
        style={{ color: C.goldInk }}
      >
        {label}
      </span>
    </div>
  );
}

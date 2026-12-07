'use client';

/**
 * A drop-in for the subset of the framer-motion API the skin uses. Renders
 * plain DOM and drives entrances with CSS plus one IntersectionObserver, so no
 * animation runtime ships. framer-motion stays in package.json so the real
 * library can be swapped back with a one-line import change.
 */
import React, { forwardRef, useEffect } from 'react';

export type Variants = Record<string, Record<string, unknown>>;
export const domAnimation = {} as const;

export function LazyMotion({
  children,
}: {
  children: React.ReactNode;
  features?: unknown;
}) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-bw-reveal]'));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('bw-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return <>{children}</>;
}

function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

function revealClassFor(hidden: Record<string, unknown> | null): string | null {
  if (!hidden) return null;
  const { x, y, scale, opacity } = hidden as Record<string, number | undefined>;
  if (typeof scale === 'number') return 'bw-reveal-scale';
  if (typeof x === 'number' && x !== 0) return x < 0 ? 'bw-reveal-right' : 'bw-reveal-left';
  if (typeof y === 'number' && y !== 0)
    return Math.abs(y) <= 16 ? 'bw-reveal-up-sm' : 'bw-reveal-up';
  if (typeof opacity === 'number' && opacity === 0) return 'bw-reveal-fade';
  return null;
}

function hoverClassFor(hover: Record<string, unknown> | undefined): string | null {
  if (!hover) return null;
  const h = hover as Record<string, number | undefined>;
  if (typeof h.scale === 'number') return 'bw-hover-scale';
  if (typeof h.y === 'number') return h.y <= -4 ? 'bw-hover-lift' : 'bw-hover-lift-sm';
  return null;
}

type StyleLike = React.CSSProperties & Record<string, unknown>;

function sanitizeStyle(style: StyleLike | undefined): React.CSSProperties | undefined {
  if (!style) return style;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(style)) {
    if (v == null) continue;
    if (typeof v === 'string' || typeof v === 'number') out[k] = v;
  }
  return out as React.CSSProperties;
}

type MotionProps = {
  variants?: Variants;
  initial?: unknown;
  animate?: unknown;
  whileInView?: unknown;
  whileHover?: Record<string, unknown>;
  whileTap?: unknown;
  transition?: { duration?: number } & Record<string, unknown>;
  viewport?: unknown;
  className?: string;
  style?: StyleLike;
  children?: React.ReactNode;
  /* Pass-through for every framer-motion prop not modelled above. No
     eslint-disable here: @typescript-eslint is not loaded in this project. */
  [key: string]: any;
};

function RevealEl({
  tag,
  revealClass,
  hoverClass,
  className,
  style,
  children,
  ...rest
}: { tag: string; revealClass: string; hoverClass: string | null } & MotionProps) {
  const Tag = tag as unknown as React.ElementType;
  return (
    <Tag
      data-bw-reveal=""
      className={cx(className, 'bw-reveal', revealClass, hoverClass)}
      style={sanitizeStyle(style)}
      {...rest}
    >
      {children}
    </Tag>
  );
}

const cache = new Map<string, React.ComponentType<MotionProps>>();

function getComponent(tag: string): React.ComponentType<MotionProps> {
  const hit = cache.get(tag);
  if (hit) return hit;

  const Comp = forwardRef<HTMLElement, MotionProps>(function MotionLite(props, ref) {
    const {
      variants,
      initial,
      animate: _animate,
      whileInView,
      whileHover,
      whileTap: _whileTap,
      transition: _transition,
      viewport: _viewport,
      className,
      style,
      children,
      ...rest
    } = props;
    const Tag = tag as unknown as React.ElementType;
    const hoverClass = hoverClassFor(whileHover);

    const hidden =
      (variants && (variants.hidden as Record<string, unknown>)) ||
      (initial && typeof initial === 'object' ? (initial as Record<string, unknown>) : null);
    const isReveal =
      !!hidden &&
      (initial === 'hidden' ||
        whileInView === 'show' ||
        typeof whileInView === 'object' ||
        typeof initial === 'object');
    const revealClass = isReveal ? revealClassFor(hidden) : null;

    if (revealClass) {
      return (
        <RevealEl
          tag={tag}
          revealClass={revealClass}
          hoverClass={hoverClass}
          className={className}
          style={style}
          {...rest}
        >
          {children}
        </RevealEl>
      );
    }

    return (
      <Tag ref={ref} className={cx(className, hoverClass)} style={sanitizeStyle(style)} {...rest}>
        {children}
      </Tag>
    );
  });

  cache.set(tag, Comp as React.ComponentType<MotionProps>);
  return Comp as React.ComponentType<MotionProps>;
}

export const m: Record<string, React.ComponentType<MotionProps>> = new Proxy(
  {},
  { get: (_t, tag: string) => getComponent(tag) },
) as Record<string, React.ComponentType<MotionProps>>;

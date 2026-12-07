import Image from 'next/image';

/* The client's own wordmark SVG, re-tokenised: navy for light surfaces, brand
   gold for the navy colophon. Not a link: there is nowhere else to send a
   reader mid-decision. */
const RATIO = 108 / 43;

export default function BrandMark({
  height = 40,
  onDark = false,
  priority = false,
}: {
  height?: number;
  onDark?: boolean;
  priority?: boolean;
}) {
  return (
    <Image
      src={onDark ? '/brand/kaizen-mark-light.svg' : '/brand/kaizen-mark.svg'}
      alt="Kaizen"
      width={Math.round(height * RATIO)}
      height={height}
      priority={priority}
      style={{ height, width: 'auto' }}
    />
  );
}

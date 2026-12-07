/**
 * 10 · Last push. An assurance and a button, no internal structure, so the
 * content stays text; it sits in the skin's kz-recap frame because the final
 * CTA is the page's premium peak. data-final hides the docked bar on desktop.
 */
import BrandMark from './brand-mark';
import { BuilderButton } from './builder-trigger';
import { C, CtaNote, Ph, SectionEyebrow } from './shared';

export function LastPush() {
  return (
    <section
      data-final
      className="px-4 py-20 sm:py-28"
      style={{
        background: `radial-gradient(ellipse 68% 44% at 50% 0%, rgba(242,221,182,0.34), transparent 62%), ${C.canvas}`,
      }}
    >
      <div data-lego="" className="kz-recap text-center">
        <div className="kz-seal" aria-hidden>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3 4 6v6c0 5 3.5 8.5 8 9 4.5-.5 8-4 8-9V6l-8-3Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </div>

        <SectionEyebrow text="STILL IN BED?" />

        <h2
          className="mx-auto mt-5 max-w-[560px] font-display text-[clamp(28px,4.2vw,42px)] font-semibold leading-[1.12]"
          style={{ color: C.ink, textWrap: 'balance' } as React.CSSProperties}
        >
          Give your body 4 hours. <span style={{ color: C.goldDeep }}>Get your evening back.</span>
        </h2>

        <div className="mx-auto mt-8 flex max-w-[440px] flex-col items-center">
          <BuilderButton full />
          <CtaNote
            className="mt-3.5"
            text="Didn't enjoy the first session? Full refund. Free cancellation up to 48 hours before."
          />
          <p className="mt-4 text-[13px]">
            <Ph>[Only if real: &ldquo;Only [N] groups a day in December&rdquo;]</Ph>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Colophon() {
  return (
    <footer data-site-footer className="px-4 py-10 sm:py-12" style={{ background: C.navyDeep }}>
      <div className="mx-auto flex max-w-[1180px] flex-col items-center gap-4 text-center">
        <BrandMark height={40} onDark />
        <p className="text-[12.5px]" style={{ color: 'rgba(253,249,241,0.55)' }}>
          © {new Date().getFullYear()} Kaizen
        </p>
      </div>
    </footer>
  );
}

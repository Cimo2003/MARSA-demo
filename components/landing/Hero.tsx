import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { formatMoney, type Lang } from '@/lib/i18n';
import { ROUTES } from '@/lib/site';
import { BagIcon, BoxIcon } from '@/components/icons';
import { ButtonLink } from '@/components/ui/Button';
import { AlgeriaDotMap } from './AlgeriaDotMap';
import { Container, type LandingCopy } from './primitives';

/**
 * A one-line pill beside a map ping. `side` says which side of the ping it sits on;
 * `top` and `at` are percentages of the map box. Hidden on phones.
 */
function MapPill({
  icon,
  strong,
  text,
  parcel,
  side,
  at,
  top,
  delay,
  bobDelay,
  dir,
  scale,
  tilt,
}: {
  icon: ReactNode;
  strong: string;
  text: string;
  /** Green icon for a parcel; orders are blue. */
  parcel?: boolean;
  side: 'left' | 'right';
  at: number;
  top: number;
  /** Seconds before it pops in. */
  delay: number;
  bobDelay?: string;
  dir: 'ltr' | 'rtl';
  /** Shrinks the pill toward its ping. */
  scale: number;
  /** 3D rotation (axis x y z, then angle) so the pill leans with the map's curve. */
  tilt: string;
}) {
  return (
    <div
      dir={dir}
      className="absolute hidden -translate-y-1/2 sm:block"
      style={{
        top: `${top}%`,
        [side === 'left' ? 'left' : 'right']: `calc(${at}% + 10px)`,
        transformOrigin: side === 'left' ? '0 50%' : '100% 50%',
        scale: String(scale),
        rotate: tilt,
      }}
    >
      <div className="animate-pop" style={{ animationDelay: `${delay}s` }}>
        <div
          className={cn(
            'flex animate-bob items-center gap-[9px] rounded-full border border-ink/7 bg-white py-[5px] ps-[5px] pe-3.5 text-[13.5px] leading-[1.2] whitespace-nowrap shadow-[0_1px_2px_rgb(11_21_51/0.06),0_20px_40px_-22px_rgb(11_21_51/0.5)]',
            bobDelay,
          )}
        >
          <span
            className={cn(
              'grid size-7 flex-none place-items-center rounded-full text-white',
              parcel
                ? 'bg-[#22a06b] shadow-[0_4px_10px_-4px_rgb(34_160_107/0.8)]'
                : 'bg-brand shadow-[0_4px_10px_-4px_rgb(47_91_255/0.8)]',
            )}
          >
            {icon}
          </span>
          <span className="font-semibold text-ink">{strong}</span>
          <span aria-hidden="true" className="size-[3px] rounded-full bg-night-soft" />
          <span className="text-muted tabular-nums">{text}</span>
        </div>
      </div>
    </div>
  );
}

export function Hero({ c, lang }: { c: LandingCopy; lang: Lang }) {
  const bag = <BagIcon className="size-3.5" strokeWidth={2} />;
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  return (
    <header id="top" className="-mt-[66px] border-b border-line">
      <Container className="relative grid min-h-[clamp(600px,100svh,840px)] place-items-center overflow-hidden bg-white pt-[66px]">
        <div
          role="img"
          dir="ltr"
          aria-label={c.mapAria}
          className="absolute top-[calc(50%+40px)] left-1/2 aspect-square w-[640px] -translate-x-1/2 -translate-y-1/2 [perspective:1100px] sm:w-[min(740px,90svh)]"
        >
          <AlgeriaDotMap />
          <MapPill
            dir={dir}
            side="right"
            at={60}
            top={9.1}
            scale={0.8}
            tilt="0.969 -0.248 0 30deg"
            delay={0.25}
            icon={bag}
            strong={c.t1a}
            text={formatMoney(4100, lang)}
          />
          <MapPill
            dir={dir}
            side="left"
            at={62}
            top={4.8}
            scale={0.78}
            tilt="0.961 0.277 0 34deg"
            delay={0.35}
            bobDelay="[animation-delay:-2s]"
            parcel
            icon={<BoxIcon className="size-3.5" strokeWidth={2} />}
            strong={c.t2a}
            text={c.t2b}
          />
          <MapPill
            dir={dir}
            side="left"
            at={69.7}
            top={78.2}
            scale={0.82}
            tilt="-0.841 0.541 0 28deg"
            delay={0.45}
            bobDelay="[animation-delay:-4s]"
            icon={bag}
            strong={c.t3a}
            text={formatMoney(3200, lang)}
          />
        </div>

        {/* Soft white glow so the text stays readable over the map. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_46%_30%_at_50%_52%,rgb(255_255_255/0.94)_0%,rgb(255_255_255/0.82)_45%,rgb(255_255_255/0)_100%)]"
        />

        <div className="pointer-events-none relative flex max-w-[880px] flex-col items-center gap-[clamp(16px,3svh,26px)] px-[clamp(20px,3.4vw,48px)] py-[clamp(40px,min(8vw,7svh),110px)] text-center">
          <div className="pointer-events-auto animate-rise [--rise-y:32px]">
            <h1 className="text-[clamp(40px,5.2vw,76px)] leading-none font-semibold tracking-[-0.042em] text-balance">
              {c.h1.split('*').map((part, i) =>
                i % 2 ? (
                  <span key={i} className="text-brand">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </h1>
          </div>
          <div className="pointer-events-auto animate-rise [animation-delay:0.05s]">
            <p className="max-w-[28em] text-[clamp(15px,1.15vw,17px)] leading-normal text-balance text-muted">
              {c.heroP}
            </p>
          </div>
          <div className="pointer-events-auto flex animate-rise flex-wrap justify-center gap-3 pt-1 [animation-delay:0.1s]">
            <ButtonLink href={ROUTES.signUp} size="sm" className="min-h-[46px] px-[22px] text-base shadow-cta">
              {c.ctaPaid}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </header>
  );
}

import { ROUTES } from '@/lib/site';
import { ChevronNextIcon } from '@/components/icons';
import { ButtonLink } from '@/components/ui/Button';
import { NumberedSteps } from '@/components/ui/NumberedSteps';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal } from '@/components/motion/Reveal';
import { CELL_DIVIDER_DARK, GRID, type LandingCopy } from './primitives';

/** "Join the pilot": how it works, and the sign-up card. Sits on the dark band with the footer. */
export function Pilot({ c }: { c: LandingCopy }) {
  return (
    <div className={GRID}>
      <div className="flex flex-col gap-[22px] bg-dots-dark px-[clamp(20px,3.4vw,48px)] pt-[clamp(72px,9vw,128px)] pb-[clamp(40px,5vw,64px)] md:col-span-6">
        <h2 id="pilot-h" className="text-[clamp(38px,4.6vw,68px)] leading-none font-semibold tracking-[-0.04em]">
          {c.piH}
        </h2>
        <p className="max-w-[26em] text-lg text-night-soft">{c.piP}</p>
        <NumberedSteps
          tone="night"
          className="mt-4"
          itemClassName="grid grid-cols-[40px_1fr] gap-3 py-4"
          steps={[
            { title: c.pi1h, text: c.pi1p },
            { title: c.pi2h, text: c.pi2p },
            { title: c.pi3h, text: c.pi3p },
          ]}
        />
      </div>
      <div
        className={`${CELL_DIVIDER_DARK} flex items-center px-[clamp(20px,3.4vw,48px)] py-[clamp(28px,5vw,72px)] md:col-span-6`}
      >
        <Reveal className="flex w-full flex-col gap-[18px] rounded-[18px] border border-night-edge bg-night-panel p-[clamp(24px,3vw,40px)]">
          <h3 className="text-[clamp(24px,2.2vw,30px)] leading-[1.2] font-semibold tracking-[-0.02em]">{c.cdH}</h3>
          <p className="text-[17px] text-night-soft">{c.cdP}</p>
          <div className="flex flex-wrap items-center gap-x-[22px] gap-y-3.5 pt-1.5">
            <ButtonLink href={ROUTES.signUp} className="min-h-[54px] px-7 text-base">
              {c.navCta}
              <ChevronNextIcon size={16} />
            </ButtonLink>
            <span className="text-[15px] text-night-muted">
              {c.haveAcc}{' '}
              <SmartLink href={ROUTES.signIn} className="font-medium text-white underline">
                {c.logIn}
              </SmartLink>
            </span>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

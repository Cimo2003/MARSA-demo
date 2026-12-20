import { formatMoney, type Lang } from '@/lib/i18n';
import { ROUTES } from '@/lib/site';
import { ArrowNextIcon } from '@/components/icons';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { Container, type LandingCopy } from './primitives';

/** A one-line call to action between the product sections and pricing. */
export function MidCta({ c, lang }: { c: LandingCopy; lang: Lang }) {
  return (
    <section aria-label={c.navCta} className="border-b border-line">
      <Container className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 px-[clamp(20px,3.4vw,48px)] py-[clamp(32px,4vw,52px)]">
        <Reveal>
          <p className="text-[clamp(24px,2.4vw,32px)] leading-[1.15] font-semibold tracking-[-0.025em]">{c.midH}</p>
          <p className="mt-1.5 text-muted">{c.midP.replace('{price}', formatMoney(1500, lang))}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <ButtonLink href={ROUTES.signUp} className="shadow-cta">
            {c.ctaPaid}
            <ArrowNextIcon size={16} />
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}

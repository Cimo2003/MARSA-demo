import { cn } from '@/lib/cn';
import { formatMoney, formatNumber, tr, type Lang } from '@/lib/i18n';
import { ROUTES } from '@/lib/site';
import { PLAN_IDS, PLAN_LIMITS, PLAN_PRICES, planNames } from '@/content/common';
import { TickIcon } from '@/components/icons';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { CELL_DIVIDER, Container, GRID, Lede, SectionTitle, type LandingCopy } from './primitives';

const DESCRIPTIONS = { Starter: 'pl1d', Growth: 'pl2d', Pro: 'pl3d' } as const;
/** Price per day, rounded, shown under each plan. */
const PER_DAY = { Starter: 50, Growth: 117, Pro: 200 } as const;
/** The plan in the middle is highlighted. */
const FEATURED = 'Growth';

export function Pricing({ c, lang }: { c: LandingCopy; lang: Lang }) {
  const included = [c.ev1, c.ev2, c.ev3, c.ev4, c.ev5];
  const n = (v: number) => formatNumber(v, lang);
  const limits = (id: (typeof PLAN_IDS)[number]) => {
    const l = PLAN_LIMITS[id];
    return [
      l.orders === null ? c.unlOrders : `${n(l.orders)} ${c.limOrders}`,
      `${n(l.team)} ${c.limTeam}`,
      l.landingPages === null ? c.unlPages : `${n(l.landingPages)} ${c.limPages}`,
      `${n(l.assistant)} ${c.limAi}`,
      `${n(l.aiImages)} ${c.limImg}`,
      `${n(l.whatsapp)} ${c.limWa}`,
    ];
  };
  return (
    <section id="pricing" aria-labelledby="price-h" className="border-b border-line">
      <Container>
        <div className={cn(GRID, 'border-b border-line')}>
          <div className="px-[clamp(20px,3.4vw,48px)] pt-[clamp(72px,9vw,120px)] pb-[clamp(32px,4vw,48px)] md:col-span-8">
            <SectionTitle id="price-h" className="text-wrap">
              {c.prH}
            </SectionTitle>
            <Lede className="mt-4 max-w-[34em]">{c.prP}</Lede>
          </div>
          <div className="hidden border-s border-line bg-dots md:col-span-4 md:block" />
        </div>

        <div className={GRID}>
          {PLAN_IDS.map((id, i) => {
            const name = tr(planNames[id], lang);
            const featured = id === FEATURED;
            return (
              <Reveal
                key={id}
                delay={i * 0.12}
                className={cn(
                  'flex flex-col gap-3.5 p-[clamp(26px,3vw,40px)] md:col-span-4',
                  i > 0 && CELL_DIVIDER,
                  featured && 'bg-white',
                )}
              >
                <span className="text-[19px] font-medium">{name}</span>
                <span className="text-[15.5px] text-muted">{c[DESCRIPTIONS[id]]}</span>
                <span className="mt-2.5">
                  <span className="text-[clamp(38px,3.6vw,52px)] leading-none font-semibold tracking-[-0.035em]">
                    {formatNumber(PLAN_PRICES[id], lang)}
                  </span>
                  <span className="mt-2 block text-muted">{c.perMonth}</span>
                </span>
                <span className="text-[14.5px] text-muted">
                  {c.perDay.replace('{price}', formatMoney(PER_DAY[id], lang))}
                </span>
                <ul className="mt-1.5 flex flex-col gap-[9px] border-t border-line pt-3.5 text-[14.5px]">
                  {limits(id).map((line) => (
                    <li key={line} className="flex gap-[9px]">
                      <TickIcon size={15} className="mt-[3px] text-brand" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={ROUTES.signUp}
                  variant={featured ? 'dark' : 'ghost'}
                  className="mt-auto min-h-12 px-4"
                >
                  {c.applyWith.replace('{plan}', name)}
                </ButtonLink>
              </Reveal>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-line px-[clamp(20px,3.4vw,48px)] py-[clamp(22px,2.6vw,32px)] text-[15px]">
          <span className="text-muted">{c.every}</span>
          {included.map((item, i) => (
            <Reveal as="span" key={item} y={10} delay={i * 0.07} className="flex items-center gap-2">
              <TickIcon size={16} className="text-brand" />
              {item}
            </Reveal>
          ))}
          <span className="basis-full text-sm text-muted">{c.prExtra}</span>
        </div>
      </Container>
    </section>
  );
}

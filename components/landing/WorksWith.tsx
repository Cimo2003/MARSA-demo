import Image from 'next/image';
import { cn } from '@/lib/cn';
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from '@/components/icons';
import { CELL_DIVIDER, Container, type LandingCopy } from './primitives';

const CHANNELS = [
  { name: 'TikTok', Icon: TikTokIcon },
  { name: 'Facebook', Icon: FacebookIcon },
  { name: 'Instagram', Icon: InstagramIcon },
  { name: 'WhatsApp', Icon: WhatsAppIcon },
] as const;

const CELL = 'flex flex-col justify-center gap-3.5 px-[clamp(20px,2.6vw,36px)] py-[clamp(22px,2.6vw,34px)]';

/** "Works with the apps you already use": the courier and the social apps. */
export function WorksWith({ c }: { c: LandingCopy }) {
  return (
    <section aria-labelledby="works-h" className="border-b border-line bg-white">
      <Container grid>
        <div className="flex flex-col justify-center gap-1.5 px-[clamp(20px,3.4vw,48px)] py-[clamp(22px,2.6vw,34px)] md:col-span-4">
          <h2 id="works-h" className="text-[17px] leading-[1.35] font-medium">
            {c.wwH}
          </h2>
          <p className="text-[14.5px] leading-normal text-muted">{c.wwP}</p>
        </div>
        <div className={cn(CELL_DIVIDER, 'flex flex-wrap md:col-span-8')}>
          <div className={cn(CELL, 'flex-[1_1_100%] border-b border-mist sm:flex-none sm:border-e sm:border-b-0')}>
            <span className="text-[13px] text-muted">{c.wwShip}</span>
            <Image
              src="/img/a779ed4bce2cd92bb95aa85b12c273d4.png"
              alt="Yalidine Express"
              width={127}
              height={30}
              className="h-[30px] w-auto self-start"
            />
          </div>
          <div className={cn(CELL, 'flex-[1_1_300px]')}>
            <span className="text-[13px] text-muted">{c.wwShare}</span>
            <ul dir="ltr" className="flex flex-wrap gap-x-[26px] gap-y-3.5 text-base font-medium text-muted">
              {CHANNELS.map(({ name, Icon }) => (
                <li key={name} className="flex items-center gap-[9px]">
                  <Icon size={24} />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

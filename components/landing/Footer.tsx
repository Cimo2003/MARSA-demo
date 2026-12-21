import type { ComponentType } from 'react';
import { LINKS, ROUTES } from '@/lib/site';
import { Logo } from '@/components/brand/Logo';
import { FacebookIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from '@/components/icons';
import { LanguageSwitch } from '@/components/layout/LanguageSwitch';
import { SmartLink } from '@/components/ui/SmartLink';
import type { Lang } from '@/lib/i18n';
import { GRID, type LandingCopy } from './primitives';

type BrandIcon = ComponentType<{ mono?: boolean; size?: number }>;

const SOCIAL: ReadonlyArray<{ name: string; href: string; Icon: BrandIcon }> = [
  { name: 'TikTok', href: LINKS.tiktok, Icon: TikTokIcon },
  { name: 'Facebook', href: LINKS.facebook, Icon: FacebookIcon },
  { name: 'Instagram', href: LINKS.instagram, Icon: InstagramIcon },
  { name: 'WhatsApp', href: LINKS.whatsapp, Icon: WhatsAppIcon },
];

type Key = keyof LandingCopy;
const COLUMNS: ReadonlyArray<{ title: Key; links: ReadonlyArray<readonly [Key, string]> }> = [
  {
    title: 'ftProduct',
    links: [
      ['nStore', '#store'],
      ['nAi', '#assistant'],
      ['nDel', '#cod'],
      ['nPrice', '#pricing'],
    ],
  },
  {
    title: 'ftCompany',
    links: [
      ['ftAboutL', ROUTES.signUp],
      ['navCta', ROUTES.signUp],
      ['ftContact', '#setup'],
    ],
  },
  {
    title: 'ftHelp',
    links: [
      ['ftFaq', '#faq'],
      ['ftSetup', '#setup'],
      ['ftSupport', '#setup'],
    ],
  },
  {
    title: 'ftLegal',
    links: [
      ['ftTerms', LINKS.terms],
      ['ftPrivacy', LINKS.privacy],
      ['ftData', '#faq'],
    ],
  },
];

const LINK = 'text-night-soft no-underline transition-colors hover:text-white';

export function Footer({ c, langLabel, onLang }: { c: LandingCopy; langLabel: string; onLang: (l: Lang) => void }) {
  return (
    <footer className="border-t border-night-line px-[clamp(20px,3.4vw,48px)] pt-[clamp(44px,5vw,72px)] text-[14.5px] text-night-muted">
      <div className={`${GRID} gap-y-10`}>
        <div className="flex flex-col gap-[18px] pe-8 md:col-span-4">
          <Logo tone="dark" height={19} className="self-start" />
          <p className="max-w-[24em] leading-[1.6]">{c.ftAbout}</p>
          <ul className="mt-1 flex gap-2.5">
            {SOCIAL.map(({ name, href, Icon }) => (
              <li key={name}>
                <SmartLink
                  href={href}
                  aria-label={name}
                  className="grid size-[42px] place-items-center rounded-[10px] border border-night-edge text-night-soft transition-colors hover:border-brand-soft hover:text-white"
                >
                  <Icon mono size={18} />
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-x-6 gap-y-8 md:col-span-8">
          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <span className="font-medium text-white">{c[col.title]}</span>
              <ul className="flex flex-col gap-2.5">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <SmartLink href={href} className={LINK}>
                      {c[label]}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-[clamp(40px,5vw,64px)] flex flex-wrap items-center justify-between gap-4 border-t border-night-line pt-[22px] pb-[30px]">
        <span>{c.ftCopy}</span>
        <LanguageSwitch label={langLabel} tone="dark" size="sm" fullNames onChange={onLang} />
      </div>
    </footer>
  );
}

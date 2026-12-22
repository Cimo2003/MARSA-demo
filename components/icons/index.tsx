// Line icons (24px grid, stroke = currentColor) and brand icons.
// Directional icons flip in right-to-left pages.
import type { ReactNode, SVGProps } from 'react';
import { cn } from '@/lib/cn';
import { APPLE_PATH, FACEBOOK_PATH, GOOGLE_PATHS, INSTAGRAM_PATH, TIKTOK_PATH, WHATSAPP_PATH } from './paths';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  size?: number;
}

function line(paths: ReactNode, defaults: { strokeWidth?: number; flip?: boolean; viewBox?: string } = {}) {
  function LineIcon({ size = 18, strokeWidth, className, ...rest }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox={defaults.viewBox ?? '0 0 24 24'}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth ?? defaults.strokeWidth ?? 1.8}
        aria-hidden="true"
        className={cn('flex-none', defaults.flip && 'rtl:-scale-x-100', className)}
        {...rest}
      >
        {paths}
      </svg>
    );
  }
  return LineIcon;
}

// ---------- navigation ----------
export const ChevronBackIcon = line(<path d="M15 5l-7 7 7 7" />, { flip: true });
export const ChevronNextIcon = line(<path d="M9 5l7 7-7 7" />, { strokeWidth: 2, flip: true });
export const ArrowNextIcon = line(<path d="M3 8h10M9 4l4 4-4 4" />, { viewBox: '0 0 16 16', flip: true });
export const ChevronDownIcon = line(<path d="M6 9l6 6 6-6" />, { strokeWidth: 2 });

// ---------- status ----------
export const CheckIcon = line(<path d="M5 12.5l4.5 4.5L19 7.5" />, { strokeWidth: 2 });
export const TickIcon = line(<path d="M3 8.5l3 3 7-7" />, { viewBox: '0 0 16 16', strokeWidth: 2 });
export const LogoutIcon = line(
  <>
    <path d="M14 4h4a2 2 0 012 2v12a2 2 0 01-2 2h-4" />
    <path d="M10 16l-4-4 4-4M6 12h10" />
  </>,
  { flip: true },
);
export const PlusIcon = line(<path d="M12 5v14M5 12h14" />, { strokeWidth: 2.2 });
export const FaqPlusIcon = line(<path d="M9 3v12M3 9h12" />, { viewBox: '0 0 18 18' });

// ---------- objects ----------
export const BagIcon = line(
  <>
    <path d="M4 7h16l-1.5 12h-13z" />
    <path d="M9 7a3 3 0 0 1 6 0" />
  </>,
  { strokeWidth: 1.6 },
);
export const SearchIcon = line(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </>,
  { strokeWidth: 1.6 },
);
export const PhoneCallIcon = line(
  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  { strokeWidth: 1.7 },
);
export const MailIcon = line(
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
  </>,
  { strokeWidth: 1.7 },
);
export const GlobeIcon = line(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
  </>,
);
export const LockIcon = line(
  <>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </>,
  { strokeWidth: 2.2 },
);
export const UploadIcon = line(
  <>
    <path d="M12 16V4M7 9l5-5 5 5" />
    <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
  </>,
);
export const FileIcon = line(
  <>
    <path d="M6 3h8l4 4v14H6z" />
    <path d="M14 3v4h4" />
  </>,
);
export const MobileIcon = line(
  <>
    <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
    <path d="M10.5 18.5h3" />
  </>,
);
export const ShopfrontIcon = line(
  <>
    <path d="M4 9l1.5-5h13L20 9" />
    <path d="M4 9h16v11H4z" />
    <path d="M9 20v-6h6v6" />
  </>,
);
export const HomeIcon = line(<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />, { strokeWidth: 1.7 });
export const GridIcon = line(
  <>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" />
  </>,
  { strokeWidth: 1.7 },
);
export const BoxIcon = line(
  <>
    <path d="M3 8l9-4 9 4-9 4z" />
    <path d="M3 8v8l9 4 9-4V8M12 12v8" />
  </>,
  { strokeWidth: 1.7 },
);

export const BellIcon = line(
  <>
    <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </>,
  { strokeWidth: 1.7 },
);
export const DotsIcon = line(
  <>
    <circle cx="5" cy="12" r="1.4" fill="currentColor" />
    <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    <circle cx="19" cy="12" r="1.4" fill="currentColor" />
  </>,
);
/** Four-point spark: marks the assistant. */
export const SparkleIcon = line(
  <>
    <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z" strokeLinejoin="round" />
    <path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" fill="currentColor" stroke="none" />
  </>,
  { strokeWidth: 1.6 },
);

// ---------- brands ----------
type BrandProps = IconProps & { mono?: boolean };

function brandSvg({ size = 20, className, ...rest }: IconProps, children: ReactNode, fill?: string) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ?? 'currentColor'}
      aria-hidden="true"
      className={cn('flex-none overflow-visible', className)}
      {...rest}
    >
      {children}
    </svg>
  );
}

export function GoogleIcon({ size = 20, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={cn('flex-none', className)}
      {...rest}
    >
      {GOOGLE_PATHS.map((p) => (
        <path key={p.fill} fill={p.fill} d={p.d} />
      ))}
    </svg>
  );
}

export const FacebookIcon = ({ mono, ...p }: BrandProps) =>
  brandSvg(p, <path d={FACEBOOK_PATH} />, mono ? undefined : '#0866FF');
export const AppleIcon = ({ mono, ...p }: BrandProps) =>
  brandSvg(p, <path d={APPLE_PATH} />, mono ? undefined : '#000000');
export const WhatsAppIcon = ({ mono, ...p }: BrandProps) =>
  brandSvg(p, <path d={WHATSAPP_PATH} />, mono ? undefined : '#25D366');

export function TikTokIcon({ mono, ...p }: BrandProps) {
  if (mono) return brandSvg(p, <path d={TIKTOK_PATH} />);
  return brandSvg(
    p,
    <>
      <g transform="translate(-.7 -.6)" fill="#25F4EE">
        <path d={TIKTOK_PATH} />
      </g>
      <g transform="translate(.7 .6)" fill="#FE2C55">
        <path d={TIKTOK_PATH} />
      </g>
      <g fill="#000000">
        <path d={TIKTOK_PATH} />
      </g>
    </>,
  );
}

/** Snapchat ghost on its yellow tile. */
export const SnapchatIcon = (p: IconProps) =>
  brandSvg(
    p,
    <>
      <rect width="24" height="24" rx="6" fill="#FFFC00" />
      <path
        d="M12 5.2c2.3 0 3.7 1.7 3.7 3.8v1.6l1.2-.4c.4-.1.8.3.5.7-.4.5-1.3.7-1.7.9.3 1.2 1.4 2.4 2.6 2.8.4.1.4.6 0 .8-.6.3-1.3.3-1.6.6-.2.3 0 .9-.6.9-.5 0-1.2-.3-2 .1-.7.4-1.2 1.1-2.1 1.1s-1.4-.7-2.1-1.1c-.8-.4-1.5-.1-2-.1-.6 0-.4-.6-.6-.9-.3-.3-1-.3-1.6-.6-.4-.2-.4-.7 0-.8 1.2-.4 2.3-1.6 2.6-2.8-.4-.2-1.3-.4-1.7-.9-.3-.4.1-.8.5-.7l1.2.4V9c0-2.1 1.4-3.8 3.7-3.8z"
        fill="#FFFFFF"
        stroke="#0B1533"
        strokeWidth=".9"
      />
    </>,
  );

/** Outline play triangle, used for "Google Play" (not the official badge). */
export const PlayStoreIcon = line(
  <path d="M4 2.8v18.4c0 .4.4.6.7.4L20.3 12.9c.3-.2.3-.6 0-.8L4.7 2.4c-.3-.2-.7 0-.7.4z" strokeLinejoin="round" />,
  { strokeWidth: 1.6 },
);

export function InstagramIcon({ mono, ...p }: BrandProps) {
  if (mono) return brandSvg(p, <path d={INSTAGRAM_PATH} />);
  return brandSvg(
    p,
    <>
      <defs>
        <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0" stopColor="#FDF497" />
          <stop offset=".05" stopColor="#FDF497" />
          <stop offset=".45" stopColor="#FD5949" />
          <stop offset=".6" stopColor="#D6249F" />
          <stop offset=".9" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <path d={INSTAGRAM_PATH} />
    </>,
    'url(#ig-grad)',
  );
}

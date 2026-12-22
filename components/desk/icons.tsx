// Line icons for the merchant dashboard (24px grid, stroke = currentColor).
import type { ReactNode, SVGProps } from 'react';
import { cn } from '@/lib/cn';

export interface DeskIconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  size?: number;
}

function icon(paths: ReactNode, opts: { flip?: boolean; sw?: number } = {}) {
  function DeskIcon({ size = 18, className, strokeWidth, ...rest }: DeskIconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth ?? opts.sw ?? 1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={cn('flex-none', opts.flip && 'rtl:-scale-x-100', className)}
        {...rest}
      >
        {paths}
      </svg>
    );
  }
  return DeskIcon;
}

export const IcHome = icon(<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />);
export const IcStore = icon(
  <>
    <path d="M4 9.5V20h16V9.5" />
    <path d="M3 9.5l1.6-5h14.8L21 9.5c0 1.5-1.3 2.5-2.7 2.5S15.6 11 15.6 9.5c0 1.5-1.3 2.5-2.7 2.5h-1.8C9.7 12 8.4 11 8.4 9.5 8.4 11 7.1 12 5.7 12S3 11 3 9.5z" />
    <path d="M10 20v-4.5h4V20" />
  </>,
);
export const IcBox = icon(
  <>
    <path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z" />
    <path d="M3.5 7.5L12 12l8.5-4.5M12 12v9" />
  </>,
);
export const IcBag = icon(
  <>
    <path d="M5 8h14l-1.2 12H6.2z" />
    <path d="M9 8a3 3 0 0 1 6 0" />
  </>,
);
export const IcUsers = icon(
  <>
    <circle cx="9" cy="8.5" r="3.2" />
    <path d="M3.5 19.5c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" />
    <path d="M15.5 5.6a3 3 0 0 1 0 5.8M17.2 14.9c1.8.5 3 2 3.4 4.6" />
  </>,
);
export const IcTruck = icon(
  <>
    <path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3.2v3.3h-7" />
    <circle cx="6.5" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </>,
  { flip: true },
);
export const IcMegaphone = icon(
  <>
    <path d="M4 10v4h3l7 4V6L7 10z" />
    <path d="M17.5 9.5a3.5 3.5 0 0 1 0 5" />
    <path d="M7 14l1.2 5H10l-.6-4" />
  </>,
  { flip: true },
);
export const IcChart = icon(
  <>
    <path d="M4 4v16h16" />
    <path d="M7.5 14.5l3.5-4 3 2.5 5-6" />
  </>,
);
export const IcSparkle = icon(
  <>
    <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z" />
    <path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" fill="currentColor" stroke="none" />
  </>,
  { sw: 1.6 },
);
export const IcGear = icon(
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2.8l1.6 2.3 2.8-.6.6 2.8 2.4 1.5-1.2 2.6 1.2 2.6-2.4 1.5-.6 2.8-2.8-.6L12 21.2l-1.6-2.3-2.8.6-.6-2.8-2.4-1.5 1.2-2.6-1.2-2.6 2.4-1.5.6-2.8 2.8.6z" />
  </>,
  { sw: 1.5 },
);
export const IcCard = icon(
  <>
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="M3 10h18M7 15h3" />
  </>,
);
export const IcSearch = icon(
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="M16 16l4.5 4.5" />
  </>,
);
export const IcBell = icon(
  <>
    <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" />
    <path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
  </>,
);
export const IcExternal = icon(
  <>
    <path d="M14 4h6v6M20 4l-9 9" />
    <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </>,
  { flip: true },
);
export const IcClose = icon(<path d="M6 6l12 12M18 6L6 18" />, { sw: 1.9 });
export const IcCheck = icon(<path d="M5 12.5l4.5 4.5L19 7.5" />, { sw: 2 });
export const IcPlus = icon(<path d="M12 5v14M5 12h14" />, { sw: 2 });
export const IcChevronDown = icon(<path d="M6 9l6 6 6-6" />, { sw: 2 });
export const IcChevronNext = icon(<path d="M9 5l7 7-7 7" />, { sw: 2, flip: true });
export const IcChevronBack = icon(<path d="M15 5l-7 7 7 7" />, { sw: 2, flip: true });
export const IcArrowNext = icon(<path d="M4 12h15M13 6l6 6-6 6" />, { flip: true });
export const IcPhone = icon(
  <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1.5 1.5 0 0 1-1.5 1.5A16.5 16.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4z" />,
);
export const IcUndo = icon(
  <>
    <path d="M9 7L4.5 11.5 9 16" />
    <path d="M4.5 11.5H15a4.5 4.5 0 0 1 0 9h-2" />
  </>,
  { flip: true },
);
export const IcRedo = icon(
  <>
    <path d="M15 7l4.5 4.5L15 16" />
    <path d="M19.5 11.5H9a4.5 4.5 0 0 0 0 9h2" />
  </>,
  { flip: true },
);
export const IcEye = icon(
  <>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="2.8" />
  </>,
);
export const IcEyeOff = icon(
  <>
    <path d="M4 4l16 16" />
    <path d="M9.5 6A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.3 7.6A16.4 16.4 0 0 0 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.2-1" />
  </>,
);
export const IcArrowUp = icon(<path d="M12 19V5M6 11l6-6 6 6" />);
export const IcArrowDown = icon(<path d="M12 5v14M6 13l6 6 6-6" />);
export const IcDesktop = icon(
  <>
    <rect x="3" y="4.5" width="18" height="12" rx="1.5" />
    <path d="M9 20h6M12 16.5V20" />
  </>,
);
export const IcTablet = icon(
  <>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M11 18h2" />
  </>,
);
export const IcMobile = icon(
  <>
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11 18h2" />
  </>,
);
export const IcPrinter = icon(
  <>
    <path d="M7 9V4h10v5" />
    <rect x="3.5" y="9" width="17" height="7.5" rx="1.5" />
    <path d="M7 14h10v6H7z" />
  </>,
);
export const IcDownload = icon(<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />);
export const IcTrash = icon(<path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12M10.5 11v5M13.5 11v5" />);
export const IcMinus = icon(<path d="M5 12h14" />);
export const IcUpload = icon(<path d="M12 16V5M7 9.5l5-5 5 5M5 20h14" />);
export const IcCamera = icon(
  <>
    <path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z" />
    <circle cx="12" cy="13" r="3.5" />
  </>,
);
export const IcCopy = icon(
  <>
    <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
    <path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" />
  </>,
);
export const IcSend = icon(<path d="M4 12l16-8-6 16-2.5-6.5z" />, { flip: true });
export const IcMic = icon(
  <>
    <rect x="9" y="3.5" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5" />
  </>,
);
export const IcMore = icon(
  <>
    <circle cx="5" cy="12" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="19" cy="12" r="1.3" fill="currentColor" stroke="none" />
  </>,
);
export const IcMenu = icon(<path d="M4 7h16M4 12h16M4 17h16" />);
export const IcGrid = icon(
  <>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" />
  </>,
);
export const IcList = icon(<path d="M8 6.5h12M8 12h12M8 17.5h12M4 6.5h.01M4 12h.01M4 17.5h.01" />, { sw: 2 });
export const IcWarning = icon(
  <>
    <path d="M12 4l9 16H3z" />
    <path d="M12 10v4.5M12 17.2v.1" />
  </>,
);
export const IcLink = icon(
  <>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </>,
);
export const IcBlock = icon(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M6 6l12 12" />
  </>,
);
export const IcNote = icon(
  <>
    <path d="M5 4h14v16H5z" />
    <path d="M8.5 9h7M8.5 13h7M8.5 17h4" />
  </>,
);
export const IcClock = icon(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </>,
);
export const IcGlobe = icon(
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5S9.6 5.9 12 3.5z" />
  </>,
);
export const IcPalette = icon(
  <>
    <path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.3 0 1.8-.8 1.8-1.7 0-1.3-1.2-1.5-1.2-2.6 0-.9.7-1.6 1.6-1.6H17a3.5 3.5 0 0 0 3.5-3.5c0-4.3-3.8-7.6-8.5-7.6z" />
    <circle cx="7.8" cy="11" r="1" fill="currentColor" stroke="none" />
    <circle cx="10.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="7.8" r="1" fill="currentColor" stroke="none" />
  </>,
);
export const IcDrag = icon(
  <>
    <circle cx="9" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="9" cy="12" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="12" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="9" cy="17.5" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="17.5" r="1.1" fill="currentColor" stroke="none" />
  </>,
);
export const IcFilter = icon(<path d="M4 6h16M7 12h10M10 18h4" />, { sw: 1.9 });
export const IcCollapse = icon(
  <>
    <rect x="3.5" y="4" width="17" height="16" rx="2" />
    <path d="M9.5 4v16" />
  </>,
  { flip: true },
);

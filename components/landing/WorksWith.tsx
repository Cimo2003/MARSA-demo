import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/cn';
import { LogoMark } from '@/components/brand/Logo';
import {
  CheckIcon,
  FacebookIcon,
  GoogleIcon,
  InstagramIcon,
  SnapchatIcon,
  TikTokIcon,
  WhatsAppIcon,
} from '@/components/icons';
import { CELL_DIVIDER, Container, type LandingCopy } from './primitives';
import './works-flow.css';

/** The drawing's own coordinates. Nodes are placed in % of it, so they stay on their wires at any width. */
const W = 760;
const H = 250;

/** Wires, and when the light starts along each one (seconds). */
const WIRES = [
  { d: 'M70 70 L280 70', at: 0 },
  { d: 'M280 70 L490 70', at: 1.2 },
  { d: 'M280 70 C385 70 385 196 490 196', at: 1.2 },
  { d: 'M490 70 L700 70', at: 2.4 },
] as const;

function FlowNode({
  x,
  y,
  at,
  title,
  sub,
  trigger,
  side,
  className,
  children,
}: {
  x: number;
  y: number;
  /** When the light reaches it (seconds). */
  at: number;
  title: string;
  sub: string;
  /** The first node: rounded at the start, like a trigger. */
  trigger?: boolean;
  /** Puts the name beside the node instead of under it. */
  side?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const delay = { animationDelay: `${at}s` };
  return (
    <div
      className={cn(
        'wf-node relative grid size-16 flex-none place-items-center rounded-xl bg-white',
        'sm:absolute sm:top-(--y) sm:left-(--x) sm:-translate-1/2',
        trigger && 'rounded-l-[32px]',
        className,
      )}
      style={{ '--x': `${(x / W) * 100}%`, '--y': `${(y / H) * 100}%`, ...delay } as CSSProperties}
    >
      {children}
      <span
        className="wf-check absolute -top-[7px] -right-[7px] grid size-[17px] place-items-center rounded-full bg-success text-white"
        style={delay}
      >
        <CheckIcon size={10} strokeWidth={3.4} />
      </span>
      <span
        className={cn(
          'absolute top-1/2 left-[calc(100%+14px)] w-max max-w-[220px] -translate-y-1/2 text-left leading-[1.35]',
          !side &&
            'sm:top-[calc(100%+10px)] sm:left-1/2 sm:w-max sm:max-w-[140px] sm:-translate-x-1/2 sm:translate-y-0 sm:text-center sm:text-balance xl:max-w-[170px]',
        )}
      >
        <span className="block text-[13.5px] font-medium">{title}</span>
        <span className="mt-0.5 block text-[11.5px] text-muted">{sub}</span>
      </span>
    </div>
  );
}

/**
 * "Works with the apps you already use", drawn as a running workflow: a post or ad brings an order,
 * WhatsApp confirms it, Yalidine ships it, and the ad pixels hear about it. Stacks on phones.
 */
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
        <div
          className={cn(CELL_DIVIDER, 'relative bg-dots px-[clamp(20px,2.6vw,36px)] pt-[46px] pb-[30px] md:col-span-8')}
        >
          <span
            dir="ltr"
            className="absolute end-4 top-3.5 inline-flex items-center gap-[7px] rounded-full border border-line bg-white py-1 pr-2.5 pl-[5px] text-xs"
          >
            <span aria-hidden="true" className="relative h-3 w-[22px] rounded-full bg-success">
              <span className="absolute top-0.5 right-0.5 size-2 rounded-full bg-white" />
            </span>
            {c.wfOn}
          </span>
          <div
            dir="ltr"
            role="img"
            aria-label={c.wfAria}
            className="relative flex w-full flex-col gap-[22px] pl-1 sm:block sm:h-[250px] sm:pl-0"
          >
            <span className="absolute top-5 bottom-5 left-9 w-[1.5px] bg-[#c3cadc] sm:hidden" />
            <svg
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="none"
              className="absolute inset-0 hidden size-full overflow-visible sm:block"
            >
              {WIRES.map(({ d }) => (
                <path key={d} d={d} className="wf-wire" />
              ))}
              {WIRES.map(({ d, at }) => (
                <path key={d} d={d} pathLength={100} className="wf-pulse" style={{ animationDelay: `${at}s` }} />
              ))}
            </svg>
            <FlowNode x={70} y={70} at={0} trigger title={c.wf1} sub="TikTok · Instagram · Facebook">
              <span className="flex items-center gap-1">
                <TikTokIcon size={14} />
                <InstagramIcon size={14} />
                <FacebookIcon size={14} />
              </span>
            </FlowNode>
            <FlowNode x={280} y={70} at={1.1} title={c.wf2} sub={c.wf2s}>
              <LogoMark width={38} />
            </FlowNode>
            <FlowNode x={490} y={70} at={2.3} title={c.wf3} sub="WhatsApp Business" className="max-sm:order-2">
              <WhatsAppIcon size={30} />
            </FlowNode>
            <FlowNode x={700} y={70} at={3.5} title={c.wf4} sub="Yalidine" className="max-sm:order-3">
              <Image
                src="/img/a779ed4bce2cd92bb95aa85b12c273d4.png"
                alt=""
                width={52}
                height={12}
                className="h-auto w-[52px]"
              />
            </FlowNode>
            <FlowNode
              x={490}
              y={196}
              at={2.3}
              side
              title={c.wf5}
              sub="Meta · TikTok · Snapchat · Google"
              className="max-sm:order-1"
            >
              <span className="grid grid-cols-2 gap-[5px]">
                <FacebookIcon size={15} />
                <TikTokIcon size={15} />
                <SnapchatIcon size={15} />
                <GoogleIcon size={15} />
              </span>
            </FlowNode>
          </div>
        </div>
      </Container>
    </section>
  );
}

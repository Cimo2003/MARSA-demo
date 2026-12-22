'use client';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { AnimatePresence, m, useInView, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { formatMoney, tr, type Lang } from '@/lib/i18n';
import { CheckIcon, WhatsAppIcon } from '@/components/icons';
import { EASE } from '@/components/motion/Reveal';
import { StatusPill, type PillTone } from '@/components/ui/StatusPill';
import { WILAYAS } from './data/wilayas';
import type { LandingCopy } from './primitives';

/**
 * The scene, step by step, with how long each step stays on screen (ms):
 * a new order comes in, the store's WhatsApp message is typed and sent, the customer
 * reads it and taps Confirm, the order turns Confirmed; a second order gets no reply
 * and goes to the team to call. Then it starts again.
 */
const STEPS = [
  ['empty', 300],
  ['order', 550],
  ['typing', 700],
  ['sent', 600],
  ['read', 450],
  ['tap', 350],
  ['confirmed', 900],
  ['order2', 650],
  ['noReply', 2000],
] as const;

type Step = (typeof STEPS)[number][0];
const NAMES = STEPS.map(([name]) => name);

/** Loops the scene while it is on screen; with reduced motion, shows the last step. */
function useSteps(ref: RefObject<Element | null>) {
  const inView = useInView(ref, { amount: 0.4 });
  const still = Boolean(useReducedMotion());
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (still || !inView) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % STEPS.length), STEPS[index]![1]);
    return () => clearTimeout(timer);
  }, [inView, index, still]);
  const at = still ? NAMES.length - 1 : index;
  return (s: Step) => at >= NAMES.indexOf(s);
}

const POP = {
  initial: { opacity: 0, y: 10, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0 },
};
const EASE_T = { duration: 0.25, ease: EASE };

function OrderRow({
  name,
  place,
  status,
  tone,
  wa,
}: {
  name: string;
  place: string;
  status: string;
  tone: PillTone | 'neutral';
  /** Shows the WhatsApp mark in the pill. */
  wa?: boolean;
}) {
  return (
    <m.div
      {...POP}
      transition={EASE_T}
      className="flex items-center justify-between gap-2.5 rounded-[10px] border border-line bg-white px-[13px] py-[11px] text-[13.5px]"
    >
      <span>
        <span className="block font-medium">{name}</span>
        <span className="text-muted">{place}</span>
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={status}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.25 }}
        >
          <StatusPill tone={tone}>
            {wa && <WhatsAppIcon size={12} />}
            {status}
          </StatusPill>
        </m.span>
      </AnimatePresence>
    </m.div>
  );
}

/** Three dots that bounce while the message is being written. */
function Typing() {
  return (
    <span className="flex gap-1 py-1" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <m.span
          key={i}
          className="size-1.5 rounded-full bg-muted"
          animate={{ y: [0, -3, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.12 }}
        />
      ))}
    </span>
  );
}

/** Grey ticks when sent, blue once the customer has read the message. */
function Ticks({ read }: { read: boolean }) {
  return (
    <span className={cn('flex transition-colors duration-300', read ? 'text-[#34B7F1]' : 'text-[#8696A0]')}>
      <CheckIcon size={13} strokeWidth={2.4} />
      <CheckIcon size={13} strokeWidth={2.4} className="-ms-2" />
    </span>
  );
}

/** The cash-on-delivery card's example: an order confirmed on WhatsApp, and one handed to the team. */
export function WhatsAppConfirm({ c, lang }: { c: LandingCopy; lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const reached = useSteps(ref);
  const amel = `${tr(WILAYAS.tiz, lang)} · ${formatMoney(7400, lang)}`;
  const yacine = `${tr(WILAYAS.ora, lang)} · ${formatMoney(4100, lang)}`;
  const confirmed = reached('confirmed');

  return (
    <div
      ref={ref}
      role="img"
      aria-label={c.waAria}
      className="mt-auto flex min-h-[404px] flex-col gap-2 rounded-[14px] bg-dots p-[18px]"
    >
      <AnimatePresence>
        {reached('order') && (
          <OrderRow
            key="amel"
            name={c.nm1}
            place={amel}
            status={confirmed ? c.stWa : reached('sent') ? c.stSent : c.stNew}
            wa={reached('sent') && !confirmed}
            tone={confirmed ? 'confirmed' : 'neutral'}
          />
        )}

        {reached('typing') && (
          <m.div
            key="chat"
            {...POP}
            transition={EASE_T}
            className="flex flex-col gap-1.5 rounded-xl bg-[#ECE5DD] p-2.5"
          >
            <span className="flex items-center gap-[7px] text-xs font-semibold">
              <WhatsAppIcon size={16} />
              {c.waFrom}
            </span>
            <m.span className="self-start rounded-[4px_10px_10px_10px] bg-white px-[11px] py-[9px] text-[13px] leading-[1.45] shadow-[0_1px_0_rgb(11_21_51/0.08)] rtl:rounded-[10px_4px_10px_10px]">
              {reached('sent') ? (
                <m.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="block"
                >
                  {c.waMsg}
                  <span className="mt-0.5 flex items-center justify-end gap-1 text-[11px] text-[#8696A0]">
                    10:42
                    <Ticks read={reached('read')} />
                  </span>
                </m.span>
              ) : (
                <Typing />
              )}
            </m.span>
            {reached('sent') && (
              <m.span {...POP} transition={EASE_T} className="flex gap-[5px]">
                {[c.waConfirm, c.waCancel, c.waAddr].map((label, i) => {
                  const pressed = i === 0 && reached('tap');
                  return (
                    <m.span
                      key={label}
                      animate={pressed && !confirmed ? { scale: [1, 0.92, 1] } : { scale: 1 }}
                      transition={{ duration: 0.35 }}
                      className={cn(
                        'relative flex-auto overflow-hidden rounded-lg px-1.5 py-1.5 text-center text-xs font-medium whitespace-nowrap transition-colors duration-200',
                        pressed ? 'bg-[#D9FDD3] text-[#0B7A5A]' : 'bg-white text-[#0B7A5A]',
                      )}
                    >
                      {label}
                      {pressed && !confirmed && (
                        <m.span
                          aria-hidden="true"
                          initial={{ scale: 0, opacity: 0.45 }}
                          animate={{ scale: 3, opacity: 0 }}
                          transition={{ duration: 0.4 }}
                          className="absolute inset-0 m-auto size-6 rounded-full bg-[#25D366]"
                        />
                      )}
                    </m.span>
                  );
                })}
              </m.span>
            )}
            {confirmed && (
              <m.span
                {...POP}
                transition={EASE_T}
                className="self-end rounded-[10px_4px_10px_10px] bg-[#D9FDD3] px-[11px] py-1.5 text-[13px] rtl:rounded-[4px_10px_10px_10px]"
              >
                {c.waConfirm}
              </m.span>
            )}
          </m.div>
        )}

        {reached('order2') && (
          <OrderRow
            key="yacine"
            name={c.nm2}
            place={yacine}
            status={reached('noReply') ? c.stNoReply : c.stSent}
            wa={!reached('noReply')}
            tone={reached('noReply') ? 'pending' : 'neutral'}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

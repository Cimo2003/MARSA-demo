'use client';
import { useEffect, useState, type RefObject } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { PHASES, PHASE_NAMES, type Phase } from '../data/assistant-scene';

export interface Scene {
  phase: Phase;
  /** True once the scene has reached `p` (and has not been cleared for the next loop). */
  reached: (p: Phase) => boolean;
  /** Reduced motion: show the finished scene and don't loop. */
  still: boolean;
}

/** Plays the scene in a loop while it is on screen, and pauses when it is not. */
export function useScene(ref: RefObject<Element | null>): Scene {
  const inView = useInView(ref, { amount: 0.15 });
  const reduce = useReducedMotion();
  // The first loop starts straight on the typing step, so nothing sits idle on arrival.
  const [index, setIndex] = useState(1);
  const still = Boolean(reduce);

  useEffect(() => {
    if (still) {
      setIndex(PHASE_NAMES.indexOf('approved'));
      return;
    }
    if (!inView) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % PHASES.length), PHASES[index]![1]);
    return () => clearTimeout(timer);
  }, [inView, index, still]);

  const phase = PHASE_NAMES[index]!;
  const cleared = phase === 'clear';
  return { phase, still, reached: (p) => !cleared && index >= PHASE_NAMES.indexOf(p) };
}

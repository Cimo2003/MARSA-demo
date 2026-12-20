// Sample numbers for the "last 14 days" panel on the landing page.
import type { WilayaId } from './wilayas';

/**
 * One bar per day. `top` is where the delivered bar starts (it always ends at y=180),
 * `returns` draws a small (1) or large (2) return marker above it.
 */
export const CASH_BARS: ReadonlyArray<{ top: number; returns?: 1 | 2; highlight?: boolean }> = [
  { top: 108, returns: 1 },
  { top: 92 },
  { top: 120, returns: 2 },
  { top: 76, returns: 1 },
  { top: 56 },
  { top: 84, returns: 1 },
  { top: 68, returns: 2 },
  { top: 100 },
  { top: 80, returns: 1 },
  { top: 104, returns: 1 },
  { top: 48 },
  { top: 64, returns: 2 },
  { top: 36, returns: 1, highlight: true },
  { top: 56 },
];

/** Orders per wilaya. Bar width is relative to the first row. */
export const TOP_WILAYAS: ReadonlyArray<{ id: WilayaId; orders: number }> = [
  { id: 'alg', orders: 64 },
  { id: 'ora', orders: 41 },
  { id: 'set', orders: 28 },
  { id: 'tiz', orders: 25 },
  { id: 'con', orders: 22 },
];

'use client';
import { memo, useCallback, useEffect, useRef, type PointerEvent, type Ref } from 'react';
import { GRATICULE_PATH, HERO_CELLS, HERO_PINGS } from './data/algeria-map';

const HOVER_RADIUS = 62;
const BASE = { land: [220, 226, 240], city: [11, 21, 51] } as const;
const HIGHLIGHT = [47, 91, 255] as const;

interface Cell {
  el: SVGRectElement;
  cx: number;
  cy: number;
  city: boolean;
  lit: boolean;
}

/**
 * Lights up the squares near the pointer. It writes styles straight to the
 * ~900 <rect> elements inside one animation frame instead of re-rendering React.
 */
function useHoverGlow() {
  const groupRef = useRef<SVGGElement>(null);
  const cells = useRef<Cell[] | null>(null);
  const frame = useRef(0);

  const getCells = () => {
    if (!cells.current && groupRef.current) {
      cells.current = Array.from(groupRef.current.querySelectorAll('rect'), (el) => {
        const x = Number(el.getAttribute('x'));
        const y = Number(el.getAttribute('y'));
        const w = Number(el.getAttribute('width'));
        return { el, cx: x + w / 2, cy: y + w / 2, city: el.dataset.city !== undefined, lit: false };
      });
    }
    return cells.current ?? [];
  };

  const clear = useCallback(() => {
    cancelAnimationFrame(frame.current);
    for (const c of cells.current ?? []) {
      c.el.style.fill = '';
      c.el.style.transform = '';
      c.lit = false;
    }
  }, []);

  const onPointerMove = useCallback((e: PointerEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const p = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
      for (const c of getCells()) {
        const d = Math.hypot(c.cx - p.x, c.cy - p.y);
        if (d < HOVER_RADIUS) {
          const k = (1 - d / HOVER_RADIUS) ** 2;
          const from = c.city ? BASE.city : BASE.land;
          const mix = Math.min(1, k * 1.6);
          const rgb = from.map((v, i) => Math.round(v + (HIGHLIGHT[i]! - v) * mix));
          c.el.style.fill = `rgb(${rgb.join(',')})`;
          c.el.style.transform = `scale(${(1 + 0.35 * k).toFixed(3)})`;
          c.lit = true;
        } else if (c.lit) {
          c.el.style.fill = '';
          c.el.style.transform = '';
          c.lit = false;
        }
      }
    });
  }, []);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return { groupRef, onPointerMove, onPointerLeave: clear };
}

/** The ~900 squares of the map. Static, so React renders them once. */
const MapCells = memo(function MapCells({ groupRef }: { groupRef: Ref<SVGGElement> }) {
  return (
    <g
      ref={groupRef}
      className="[&>rect]:origin-center [&>rect]:fill-track [&>rect]:transition-[fill,transform] [&>rect]:duration-350 [&>rect]:ease-out [&>rect]:[transform-box:fill-box] [&>rect[data-city]]:animate-dz-wave [&>rect[data-city]]:fill-ink"
    >
      {HERO_CELLS.map(([x, y, size, delay, city]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={size}
          height={size}
          data-city={city ? '' : undefined}
          style={{ animationDelay: `${delay}s` }}
        />
      ))}
    </g>
  );
});

/** Dot map of Algeria with a faint graticule and three pulsing order locations. */
export function AlgeriaDotMap() {
  const { groupRef, onPointerMove, onPointerLeave } = useHoverGlow();
  return (
    <svg
      viewBox="-5 0 540 535"
      width="100%"
      height="100%"
      aria-hidden="true"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="block overflow-visible"
    >
      <defs>
        <radialGradient id="dzfade" cx="264.1" cy="252.8" r="427.9" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset=".62" stopColor="#fff" stopOpacity=".9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="dzmask">
          <rect x="-200" y="-200" width="940" height="940" fill="url(#dzfade)" />
        </mask>
      </defs>
      <circle cx="264.1" cy="252.8" r="427.9" fill="none" stroke="#E3E7F1" strokeWidth="1" mask="url(#dzmask)" />
      <path mask="url(#dzmask)" d={GRATICULE_PATH} fill="none" stroke="#E9EDF6" strokeWidth="1" />
      <MapCells groupRef={groupRef} />
      {HERO_PINGS.map((p) => (
        <g key={`${p.x}-${p.y}`} fill="#2F5BFF">
          <rect
            x={p.x}
            y={p.y}
            width={p.size}
            height={p.size}
            className="origin-center animate-ping-square [transform-box:fill-box]"
            style={{ animationDelay: `${p.delay}s` }}
          />
          <rect x={p.x} y={p.y} width={p.size} height={p.size} />
        </g>
      ))}
    </svg>
  );
}

import { useEffect, useRef, useState } from "react";

// Live-style candlestick chart: new candles print on the right and slide left smoothly.
// Purely illustrative (generated random walk), not market data.
type Candle = { id: number; o: number; c: number; h: number; l: number };

const STEP = 23; // horizontal spacing in viewBox units
const SLOTS = 27; // one extra slot off-canvas on the left for a clean slide-out
const H = 300;
const TICK_MS = 1100;

const yOf = (v: number) => 20 + (100 - v) * 2.6; // v in 0..100 → y in viewBox

function makeNext(prev: number, id: number): Candle {
  const o = prev;
  const c = Math.min(94, Math.max(6, o + (Math.random() - 0.47) * 14));
  const h = Math.max(o, c) + Math.random() * 5;
  const l = Math.min(o, c) - Math.random() * 5;
  return { id, o, c, h: Math.min(99, h), l: Math.max(1, l) };
}

function seed(): Candle[] {
  const out: Candle[] = [];
  let p = 50;
  for (let i = 0; i < SLOTS; i++) {
    const c = makeNext(p, i);
    out.push(c);
    p = c.c;
  }
  return out;
}

export function LiveCandleChart({ className = "" }: { className?: string }) {
  const [candles, setCandles] = useState<Candle[]>(seed);
  const nextId = useRef(SLOTS);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setCandles((prev) => {
        const last = prev[prev.length - 1];
        const next = makeNext(last.c, nextId.current++);
        return [...prev.slice(1), next];
      });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, []);

  const latest = candles[candles.length - 1];
  const W = 600;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label="Animated illustrative candlestick chart, not live market data"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="chartFade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#e11d2e" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#e11d2e" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gridLine" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#e11d2e" stopOpacity="0" />
          <stop offset="100%" stopColor="#e11d2e" stopOpacity="0.9" />
        </linearGradient>
        <filter id="redGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* horizontal guide lines */}
      {[50, 110, 170, 230, 290].map((y) => (
        <line key={y} x1="0" x2={W} y1={y} y2={y} stroke="var(--chart-grid)" strokeWidth="1" strokeDasharray="2 6" />
      ))}
      <rect x="0" y="0" width={W} height={H} fill="url(#chartFade)" />

      {/* candles */}
      {candles.map((c, i) => {
        const x = i * STEP - STEP;
        const up = c.c >= c.o;
        const top = yOf(Math.max(c.o, c.c));
        const bottom = yOf(Math.min(c.o, c.c));
        const color = up ? "var(--chart-up)" : "#e11d2e";
        return (
          <g
            key={c.id}
            style={{ transform: `translateX(${x}px)`, transition: `transform ${TICK_MS}ms linear` }}
          >
            <line x1={11} x2={11} y1={yOf(c.h)} y2={yOf(c.l)} stroke={color} strokeOpacity={0.85} strokeWidth="2" />
            <rect
              x={0}
              y={top}
              width="14"
              height={Math.max(3, bottom - top)}
              rx="2"
              fill={color}
              fillOpacity={up ? 0.92 : 1}
              className={i === candles.length - 1 ? "candle-pop" : undefined}
            />
          </g>
        );
      })}

      {/* moving demo price line + tag */}
      <g
        style={{
          transform: `translateY(${yOf(latest.c)}px)`,
          transition: "transform 900ms cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <line x1="0" x2={W - 60} y1="0" y2="0" stroke="url(#gridLine)" strokeWidth="1.2" strokeDasharray="4 4" />
        <g transform={`translate(${W - 58} -11)`}>
          <rect width="58" height="22" rx="6" fill="#e11d2e" filter="url(#redGlow)" />
          <text x="29" y="15" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff" fontFamily="Outfit, sans-serif">
            DEMO
          </text>
        </g>
      </g>
    </svg>
  );
}

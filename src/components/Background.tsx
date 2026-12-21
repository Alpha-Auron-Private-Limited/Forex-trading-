import { useEffect, useMemo, useRef, useState } from "react";

// Floating crimson particles (pure CSS, GPU-friendly). Positions are generated once per mount.
function Particles({ count = 10 }: { count?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        delay: -Math.random() * 20,
        duration: 14 + Math.random() * 16,
        size: Math.random() > 0.8 ? 3 : 2,
      })),
    [count],
  );
  return (
    <>
      {items.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: `${p.left}%`,
            bottom: "-4%",
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </>
  );
}

// Lightweight canvas of scrolling candlesticks + a faint crimson price trace.
// Pauses when off-screen, draws a single static frame for reduced-motion users.
export function CandleCanvas({ className = "", opacity = 1 }: { className?: string; opacity?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SPACING = 16;
    const BODY = 8;
    const SPEED = 18; // px per second
    let w = 0;
    let h = 0;
    let candles: { o: number; c: number; hi: number; lo: number }[] = [];
    let offset = 0;
    let raf = 0;
    let last = 0;
    let visible = true;
    let light = document.documentElement.dataset.theme === "light";

    const clamp = (v: number) => Math.min(0.92, Math.max(0.08, v));
    const gen = (prevClose: number) => {
      const o = prevClose;
      const c = clamp(o + (Math.random() - 0.48) * 0.07);
      const hi = Math.min(0.98, Math.max(o, c) + Math.random() * 0.03);
      const lo = Math.max(0.02, Math.min(o, c) - Math.random() * 0.03);
      return { o, c, hi, lo };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.ceil(w / SPACING) + 3;
      candles = [];
      let p = 0.5;
      for (let i = 0; i < count; i++) {
        const c = gen(p);
        candles.push(c);
        p = c.c;
      }
      draw();
    };

    const yOf = (v: number) => h * 0.12 + (1 - v) * h * 0.76;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // price trace
      ctx.beginPath();
      candles.forEach((c, i) => {
        const x = i * SPACING - offset + BODY;
        const y = yOf(c.c);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = light ? "rgba(185,28,43,0.34)" : "rgba(225,29,46,0.22)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      candles.forEach((c, i) => {
        const x = i * SPACING - offset;
        const up = c.c >= c.o;
        const color = up
          ? light ? "rgba(23,32,43,0.45)" : "rgba(255,255,255,0.5)"
          : light ? "rgba(185,28,43,0.6)" : "rgba(225,29,46,0.55)";
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + BODY / 2, yOf(c.hi));
        ctx.lineTo(x + BODY / 2, yOf(c.lo));
        ctx.stroke();
        const top = yOf(Math.max(c.o, c.c));
        const bottom = yOf(Math.min(c.o, c.c));
        ctx.fillStyle = color;
        ctx.fillRect(x, top, BODY, Math.max(2, bottom - top));
      });
    };

    const loop = (t: number) => {
      if (!visible) {
        raf = 0;
        return;
      }
      const dt = last ? (t - last) / 1000 : 0;
      last = t;
      offset += SPEED * dt;
      while (offset >= SPACING) {
        offset -= SPACING;
        candles.shift();
        candles.push(gen(candles[candles.length - 1].c));
      }
      draw();
      raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);

    const themeObserver = new MutationObserver(() => {
      light = document.documentElement.dataset.theme === "light";
      draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduce && !raf) {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    if (!reduce) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      io.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    />
  );
}

// Layered ambient background: animated grid, drifting crimson/crimson orbs, particles, optional candles.
export function AmbientBackground({
  candles = false,
  intensity = 1,
  className = "",
}: {
  candles?: boolean;
  intensity?: number;
  className?: string;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="parallax-layer absolute inset-0" style={{ ["--speed" as string]: -0.05 }}>
        <div
          className="grid-bg absolute inset-0 opacity-60"
          style={{
            opacity: 0.5 * intensity,
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 78%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 78%)",
          }}
        />
      </div>
      <div
        className="orb -left-24 top-10 h-[28rem] w-[28rem] bg-crimson/20"
        style={{ opacity: intensity }}
      />
      <div
        className="orb -right-24 top-1/3 h-[24rem] w-[24rem] bg-crimson/15"
        style={{ opacity: intensity, animationDelay: "-6s" }}
      />
      <div
        className="orb bottom-0 left-1/3 h-[20rem] w-[20rem] bg-crimson/10"
        style={{ opacity: intensity, animationDelay: "-11s" }}
      />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      <Particles />
      {candles && <CandleCanvas opacity={0.9} />}
    </div>
  );
}

// Small hook for a scroll position value used by a few decorative elements.
export function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(window.scrollY));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return y;
}

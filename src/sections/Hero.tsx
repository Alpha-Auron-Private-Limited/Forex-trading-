import { AmbientBackground } from "../components/Background";
import { Icon } from "../components/Icon";
import { LiveCandleChart } from "../components/LiveCandles";
import { Logo } from "../components/Logo";
import { delay } from "../components/ui";
import { PHONE_DISPLAY, TEL_HREF, WHATSAPP_BASE } from "../lib/contact";

const HEADING_WORDS = ["FOREX", "TRADING", "&", "ANALYSIS"];

export function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-24">
      <AmbientBackground candles intensity={1} />
      <div className="absolute inset-x-0 top-0 -z-0 h-[70vh] bg-[radial-gradient(ellipse_at_top,rgba(225,29,46,0.22),transparent_60%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        {/* Copy */}
        <div>
          <div className="hero-rise flex flex-wrap items-center gap-4" style={delay(0)}>
            <Logo size="hero" className="logo-enter h-16 sm:h-20" />
            <div className="hidden h-12 w-px bg-white/20 lg:block" />
            <p className="hidden text-xs font-medium uppercase leading-relaxed tracking-[0.2em] text-mist lg:block">
              Intelligence in Every Innovation
              <span className="block text-[10px] tracking-[0.2em] text-white/50">
                A division of Alpha Auron Private Limited
              </span>
            </p>
          </div>

          <p className="hero-rise mt-7 text-xs font-bold uppercase tracking-[0.18em] text-crimson sm:text-sm" style={delay(1)}>
            January 2027 · Offline classroom · Punganur
          </p>

          <h1 className="mt-4 font-display text-[2.6rem] font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.6rem]">
            {HEADING_WORDS.map((w, i) => (
              <span
                key={w + i}
                className={`hero-rise mr-[0.22em] inline-block ${i < 2 ? "text-white" : "crimson-text"}`}
                style={delay(i + 1, 110)}
              >
                {w}
              </span>
            ))}
          </h1>

          <p className="hero-rise mt-5 max-w-xl text-base leading-relaxed text-mist sm:text-lg" style={delay(5)}>
            A 4-week, instructor-led Forex course. Learn market fundamentals, chart analysis, risk management and
            institutional trading concepts in person.
          </p>

          <div className="hero-rise mt-7 max-w-xl border-l-[3px] border-crimson pl-5 sm:pl-6" style={delay(6)}>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-crimson">January special training offer</p>
            <div className="mt-2 flex flex-wrap items-end gap-x-4 gap-y-1">
              <span className="font-display text-6xl font-extrabold leading-none text-white price-glow sm:text-7xl">₹4,999</span>
              <span className="pb-1 font-display text-lg font-bold leading-tight text-white sm:text-xl">
                All 3 levels included
              </span>
            </div>
            <p className="mt-2 text-sm text-mist">Foundation + Professional + Elite · 12 modules · 36 classroom hours</p>
            <p className="mt-1 text-xs text-mist">
              Regular combined value <span className="line-through decoration-crimson/70">₹29,997</span> · Offer ends 30 Dec 2026, 11:59 PM IST
            </p>
          </div>

          <div className="hero-rise mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={delay(7)}>
            <a
              href="#apply"
              className="btn-crimson btn-crimson-pulse group inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-bold uppercase tracking-wider sm:text-base"
            >
              Secure Your January Admission
              <Icon name="arrow" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={WHATSAPP_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold"
            >
              <Icon name="whatsapp" className="h-5 w-5" /> Ask on WhatsApp
            </a>
          </div>
          <div className="hero-rise mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mist" style={delay(8)}>
            <span>Batch: 1–28 January 2027</span>
            <a href={TEL_HREF} className="inline-flex items-center gap-2 font-semibold text-crimson hover:underline">
              <Icon name="phone" className="h-4 w-4" /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Live chart */}
        <div className="hero-rise relative mx-auto w-full max-w-xl" style={delay(4)}>
          <div className="glass relative overflow-hidden rounded-3xl p-5 shadow-2xl shadow-black/80 sm:p-6">
            <div className="scan-bar" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-mist">Market Structure</p>
                <p className="mt-1 font-display text-lg font-semibold text-white">Illustrative Chart Lab</p>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-crimson/50 bg-crimson/10 px-3 py-1.5 text-[11px] font-semibold text-white">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-crimson" />
                </span>
                Classroom practice
              </div>
            </div>

            <LiveCandleChart className="mt-6 h-auto w-full" />

            <div className="mt-2 flex items-center justify-between text-[11px] uppercase tracking-wider text-mist">
              <span>Sessions · Asia · London · New York</span>
              <span className="text-white/80">Structure · Liquidity · Risk</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

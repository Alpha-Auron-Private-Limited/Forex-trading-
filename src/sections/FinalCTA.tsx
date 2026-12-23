import { AmbientBackground } from "../components/Background";
import { Icon } from "../components/Icon";
import { CountUp, delay } from "../components/ui";
import { PHONE_DISPLAY, TEL_HREF, WHATSAPP_BASE } from "../lib/contact";

export function FinalCTA() {
  return (
    <section id="admission" className="relative isolate overflow-hidden py-24 md:py-32">
      <AmbientBackground candles intensity={1} />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(225, 29, 46,0.14),transparent_65%)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="reveal text-xs font-bold uppercase tracking-[0.3em] text-crimson">January 2027 Special Offer</p>
        <h2 className="reveal mt-5 font-display text-4xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl" style={delay(1)}>
          YOUR TRADING JOURNEY <span className="crimson-text">STARTS HERE.</span>
        </h2>
        <p className="reveal mx-auto mt-5 max-w-2xl text-base text-mist sm:text-lg" style={delay(2)}>
          From Forex Fundamentals to Advanced Institutional Trading Concepts.
        </p>

        <div className="reveal-scale animated-border mx-auto mt-14 max-w-4xl" style={delay(3)}>
          <div className="crimson-glow rounded-3xl p-6 sm:p-10">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { label: "All Three Packages", value: 4999, sub: "ALL THREE PACKAGES", highlight: false },
                { label: "Add the Complete Certificate Combo", value: 1050, sub: "ADD THE COMPLETE CERTIFICATE COMBO", highlight: false },
                { label: "Complete Training + Certificates", value: 6049, sub: "COMPLETE TRAINING + CERTIFICATES", highlight: true },
              ].map((p, i) => (
                <div
                  key={p.sub}
                  className={`reveal rounded-2xl border p-5 ${p.highlight ? "border-crimson/60 bg-crimson/10" : "border-white/10 bg-ink/60"}`}
                  style={delay(i + 3, 100)}
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-mist">{p.sub}</p>
                  <p className={`mt-3 font-display text-4xl font-extrabold ${p.highlight ? "crimson-text" : "text-white"}`}>
                    ₹<CountUp to={p.value} duration={1800} />
                  </p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-crimson">ONLY</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 border-t border-white/10 pt-7 text-sm text-mist sm:flex-row sm:gap-8">
              <p className="flex items-center gap-2">
                <Icon name="calendar" className="h-4 w-4 text-crimson" /> Batch dates: <strong className="text-white">1 January – 28 January 2027</strong>
              </p>
              <p className="flex items-center gap-2">
                <Icon name="clock" className="h-4 w-4 text-crimson" /> Offer expiry: <strong className="text-white">30 December 2026, 11:59 PM IST</strong>
              </p>
            </div>
          </div>
        </div>

        <div className="reveal mt-12 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-wrap">
          <a
            href="#apply"
            className="btn-crimson btn-crimson-pulse inline-flex items-center justify-center gap-3 rounded-full px-8 py-5 text-sm font-bold uppercase tracking-wider sm:text-base"
          >
            Secure Your January Admission
            <Icon name="arrow" className="h-5 w-5" />
          </a>
          <a
            href={WHATSAPP_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-crimson inline-flex items-center justify-center gap-2 rounded-full px-8 py-5 text-sm uppercase tracking-wider"
          >
            <Icon name="whatsapp" className="h-5 w-5" /> Get Details on WhatsApp
          </a>
          <a
            href={TEL_HREF}
            className="btn-ghost inline-flex items-center justify-center gap-2 rounded-full px-8 py-5 text-sm font-bold uppercase tracking-wider"
            aria-label={`Call admissions now on ${PHONE_DISPLAY}`}
          >
            <Icon name="phone" className="h-5 w-5" /> Call Admissions Now
          </a>
        </div>
      </div>
    </section>
  );
}

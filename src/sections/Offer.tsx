import { AmbientBackground } from "../components/Background";
import { Icon } from "../components/Icon";
import { CountUp, delay, SectionHeading, useOfferDeadline } from "../components/ui";
import { WHATSAPP_BASE } from "../lib/contact";

const INCLUSIONS = [
  "Foundation Trader curriculum",
  "Professional Trader curriculum",
  "Elite Trader curriculum",
  "All 12 modules",
  "All listed curriculum topics",
  "Practical chart analysis",
  "Demo trading exercises",
  "Strategy development",
  "Prop firm preparation",
  "Institutional concepts",
  "Smart Money Concepts",
  "Personal trading model development",
  "Trainer guidance and practical feedback",
];

const REGULAR = [
  { name: "Foundation Trader", price: "₹4,999" },
  { name: "Professional Trader", price: "₹9,999" },
  { name: "Elite Trader", price: "₹14,999" },
];

export function Offer() {
  const cd = useOfferDeadline();
  const units = [
    { v: cd.days, l: "Days" },
    { v: cd.hours, l: "Hours" },
    { v: cd.minutes, l: "Minutes" },
    { v: cd.seconds, l: "Seconds" },
  ];

  return (
    <section id="offer" className="relative overflow-hidden py-24 md:py-32">
      <AmbientBackground intensity={0.7} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="January 2027 Special Offer"
          title={
            <>
              One complete Forex education pathway. <span className="crimson-text">Three professional levels.</span>{" "}
              One special price.
            </>
          }
        />

        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Regular pricing */}
          <div className="reveal glass flex flex-col rounded-3xl p-7 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">Regular individual packages</p>
            <ul className="mt-6 divide-y divide-white/10">
              {REGULAR.map((r, i) => (
                <li key={r.name} className="reveal flex items-center justify-between py-5" style={delay(i)}>
                  <span className="font-medium text-white">{r.name}</span>
                  <span className="font-display text-xl text-mist line-through decoration-white/30">{r.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-mist">Regular combined value</p>
              <p className="mt-1 font-display text-3xl font-bold text-white">₹29,997</p>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-mist">
              Students receive access to all three complete training packages through the January offer. Instruction
              and practical work are organised progressively across four weeks.
            </p>

            {/* Validity */}
            <div className="mt-6 space-y-3 text-sm">
              <p className="flex items-start gap-3 text-mist">
                <Icon name="calendar" className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                <span>
                  Offer validity: <strong className="text-white">30 December 2026, 11:59 PM (IST)</strong>
                </span>
              </p>
              <p className="flex items-start gap-3 text-mist">
                <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                <span>
                  January batch: <strong className="text-white">1 January 2027 to 28 January 2027</strong>
                </span>
              </p>
            </div>
          </div>

          {/* Offer card */}
          <div className="reveal-scale animated-border">
            <div className="crimson-glow relative flex h-full flex-col rounded-3xl p-7 sm:p-10">
              <div className="absolute -top-px left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-crimson to-transparent" />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-crimson">January Offer</p>
              <div className="mt-4 flex flex-wrap items-end gap-3">
                <span className="font-display text-6xl font-extrabold leading-none sm:text-8xl price-glow">
                  ₹<CountUp to={4999} duration={2200} />
                </span>
                <span className="pb-2 font-display text-2xl font-bold text-crimson">ONLY.</span>
              </div>
              <p className="mt-5 text-base text-white sm:text-lg">
                Students receive access to all three complete training packages.
              </p>

              <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {INCLUSIONS.map((item, i) => (
                  <li key={item} className="reveal flex items-start gap-3 text-sm text-mist" style={delay(i, 60)}>
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-crimson/15 text-red-300">
                      <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-white/10 pt-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">
                  {cd.expired ? "Offer window closed" : "Offer closes in"}
                </p>
                {!cd.expired ? (
                  <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-live="off">
                    {units.map((u) => (
                      <div key={u.l} className="rounded-xl border border-crimson/20 bg-ink/70 py-3 text-center">
                        <div className="font-display text-2xl font-bold tabular-nums text-white sm:text-3xl">
                          {String(u.v).padStart(2, "0")}
                        </div>
                        <div className="mt-1 text-[10px] uppercase tracking-wider text-mist">{u.l}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-mist">
                    This offer has ended. Contact admissions for current batch details.
                  </p>
                )}
                <p className="mt-3 text-xs text-mist">Deadline: 30 December 2026, 11:59 PM IST</p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#apply"
                  className="btn-crimson btn-crimson-pulse inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold uppercase tracking-wider"
                >
                  Secure Your January Admission
                </a>
                <a
                  href={WHATSAPP_BASE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-crimson inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm"
                >
                  <Icon name="whatsapp" className="h-5 w-5" /> Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="reveal mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-mist">
          Offer applies to the January 2027 batch only. Participation certificates and assessment certificates are
          subject to the eligibility conditions described in the Certificate Programme.
        </p>
      </div>
    </section>
  );
}

import { AmbientBackground } from "../components/Background";
import { Icon, type IconName } from "../components/Icon";
import { CountUp, Disclaimer, delay, SectionHeading } from "../components/ui";

const STATS = [
  { to: 3, label: "Training Levels" },
  { to: 12, label: "Structured Modules" },
  { to: 36, label: "Offline Classroom Hours" },
  { to: 4, label: "Intensive Weeks" },
];

const RECEIVE: { icon: IconName; title: string; text: string }[] = [
  { icon: "file", title: "Study Materials", text: "Complete digital and printable study materials." },
  { icon: "chart", title: "Chart Reading Practice", text: "Practical chart-reading exercises and guided chart analysis sessions." },
  { icon: "target", title: "Demo Trading Practice", text: "Guided demo trading practice sessions with defined objectives." },
  { icon: "book", title: "Trading Journal", text: "Basic trading journal template, with an advanced journal system at Professional level." },
  { icon: "layers", title: "Strategy Workshops", text: "Strategy development workshops and structured exercises." },
  { icon: "users", title: "Trainer Feedback", text: "Trainer guidance and individual performance feedback." },
  { icon: "shield", title: "Prop Firm Simulations", text: "Simulated challenge exercises with tracking and readiness feedback." },
  { icon: "award", title: "Assessments & Certificates", text: "Level-wise course assessments and eligibility for Academy certificates." },
];

export function Overview() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      <AmbientBackground intensity={0.5} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Course Overview"
          title={
            <>
              Professional Forex education, built in <span className="crimson-text">structured levels</span>.
            </>
          }
          subtitle={
            <>
              The Forex Trading & Analysis programme by Alpha Auron Academy takes you from market fundamentals to
              institutional trading concepts. Every level builds on the last, so you understand the why behind every
              chart, not just the what.
            </>
          }
        />

        <p className="reveal mx-auto mt-6 w-fit rounded-full border border-crimson/30 bg-crimson/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-crimson-soft">
          Professional Training • Prop Firm Preparation • Strategy Mastery
        </p>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className="reveal card-hover glass rounded-2xl p-6 text-center" style={delay(i)}>
              <div className="font-display text-5xl font-extrabold text-white">
                <CountUp to={s.to} />
              </div>
              <p className="mt-2 text-sm text-mist">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Who it is for",
              text: "Anyone interested in understanding Forex markets, technical analysis, trading concepts and financial market education. No previous Forex knowledge is required to begin.",
            },
            {
              title: "What you will learn",
              text: "Forex market structure, trading platforms, candlestick and chart analysis, risk management, advanced market structure, strategy development, prop firm rules and Smart Money Concepts.",
            },
            {
              title: "How it is delivered",
              text: "Offline, on-site classroom training at Alpha Auron Academy: three days per week, three hours per day, with independent chart practice and assignments in between.",
            },
          ].map((c, i) => (
            <div key={c.title} className="reveal card-hover glass rounded-2xl p-7" style={delay(i)}>
              <h3 className="font-display text-xl font-semibold text-white">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-mist">{c.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <Disclaimer />
        </div>
      </div>
    </section>
  );
}

export function WhatStudentsReceive() {
  return (
    <section id="benefits" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-charcoal/40 to-ink" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What Students Receive"
          title={
            <>
              Everything you need to <span className="crimson-text">practise like a professional</span>.
            </>
          }
          subtitle="Study resources, guided practice and feedback designed to build real chart-reading skill, not shortcuts."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RECEIVE.map((r, i) => (
            <div key={r.title} className="reveal card-hover group rounded-2xl border border-white/10 bg-charcoal/60 p-6" style={delay(i % 4)}>
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-crimson/25 bg-crimson/10 text-crimson transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Icon name={r.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

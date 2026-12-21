import { AmbientBackground } from "../components/Background";
import { Icon } from "../components/Icon";
import { delay, SectionHeading } from "../components/ui";
import { ROADMAP } from "../data/content";
import { ADDRESS, MAPS_DIRECTIONS_URL, WHATSAPP_BASE, TEL_HREF, PHONE_DISPLAY } from "../lib/contact";

const WEEK_STRUCTURE = [
  {
    day: "Day 1",
    title: "Theory & Demonstrations",
    text: "Instructor-led theory, concepts and demonstrations.",
  },
  {
    day: "Day 2",
    title: "Technical Analysis",
    text: "Technical analysis, chart reading and practical exercises.",
  },
  {
    day: "Day 3",
    title: "Application & Review",
    text: "Strategy application, demo practice, assignments and weekly review.",
  },
];

const BATCH_FACTS = [
  { icon: "calendar" as const, label: "Batch dates", value: "1 January 2027 – 28 January 2027" },
  { icon: "clock" as const, label: "Duration", value: "4 weeks / 28 days" },
  { icon: "pin" as const, label: "Training mode", value: "Offline, on-site classroom training" },
  { icon: "users" as const, label: "Frequency", value: "3 days per week · 3 hours per day" },
];

const CLASS_STATS = [
  { value: "9", label: "Classroom hours per week" },
  { value: "12", label: "Classroom sessions across four weeks" },
  { value: "36", label: "Total classroom hours" },
];

export function Schedule() {
  return (
    <section id="schedule" className="relative overflow-hidden py-24 md:py-32">
      <AmbientBackground candles intensity={0.55} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Official Training Schedule"
          title={
            <>
              January 2027 batch: <span className="crimson-text">four focused weeks</span>.
            </>
          }
          subtitle="A structured, instructor-led batch with classroom sessions three days a week and independent practice in between."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          {/* Batch card */}
          <div className="reveal animated-border">
            <div className="flex h-full flex-col rounded-3xl p-7 sm:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">January 2027 Batch</p>
              <p className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">1 January – 28 January 2027</p>
              <ul className="mt-8 divide-y divide-white/10">
                {BATCH_FACTS.map((f) => (
                  <li key={f.label} className="flex items-start gap-4 py-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-crimson/10 text-crimson">
                      <Icon name={f.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-mist">{f.label}</p>
                      <p className="mt-0.5 font-medium text-white">{f.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-auto rounded-2xl border border-crimson/25 bg-crimson/5 p-5">
                <p className="text-sm font-semibold text-crimson-soft">Class days and timings</p>
                <p className="mt-1 text-sm text-mist">Schedule will be communicated during admission.</p>
              </div>
            </div>
          </div>

          {/* Classroom stats + weekly structure */}
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-3 gap-4">
              {CLASS_STATS.map((s, i) => (
                <div key={s.label} className="reveal card-hover glass rounded-2xl p-5 text-center" style={delay(i)}>
                  <p className="font-display text-4xl font-extrabold text-white sm:text-5xl">{s.value}</p>
                  <p className="mt-2 text-[11px] uppercase leading-snug tracking-wider text-mist sm:text-xs">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="reveal glass rounded-3xl p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">Weekly structure</p>
              <div className="mt-5 space-y-4">
                {WEEK_STRUCTURE.map((w, i) => (
                  <div key={w.day} className="reveal flex gap-4" style={delay(i + 1)}>
                    <div className="flex flex-col items-center">
                      <span className="grid h-9 w-9 place-items-center rounded-full border border-crimson/50 bg-crimson/10 text-xs font-bold text-crimson">
                        {i + 1}
                      </span>
                      {i < WEEK_STRUCTURE.length - 1 && <span className="mt-1 h-full w-px bg-crimson/30" />}
                    </div>
                    <div className="pb-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-mist">{w.day}</p>
                      <p className="font-display text-lg font-semibold text-white">{w.title}</p>
                      <p className="text-sm text-mist">{w.text}</p>
                    </div>
                  </div>
                ))}
                <div className="reveal flex gap-4" style={delay(4)}>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-mist">
                    <Icon name="book" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-mist">Other days</p>
                    <p className="font-display text-lg font-semibold text-white">Independent Practice</p>
                    <p className="text-sm text-mist">Independent chart practice, journaling, revision and assignments.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Roadmap */}
        <div id="roadmap" className="mt-24">
          <div className="reveal text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">Four-Week Training Roadmap</p>
            <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              Progressive instruction across all three levels
            </h3>
            <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-mist sm:text-base">
              All three levels are accessible under the January offer. Instruction and practical work are organised
              progressively across the four weeks, so each week builds on the one before.
            </p>
          </div>

          <div className="relative mt-14">
            {/* progress line (desktop) */}
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-white/10 lg:block" aria-hidden="true">
              <div className="reveal-line h-px w-full bg-gradient-to-r from-crimson via-crimson-soft to-crimson" />
            </div>
            <ol className="grid gap-6 lg:grid-cols-4 lg:gap-5">
              {ROADMAP.map((w, i) => (
                <li key={w.week} className="reveal relative" style={delay(i, 150)}>
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full border border-crimson/50 bg-ink font-display text-base font-bold text-crimson shadow-[0_0_25px_-5px_rgba(225, 29, 46,0.7)]">
                      {w.week}
                    </span>
                    <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-white lg:mt-5">
                      Week {w.week}
                    </p>
                  </div>
                  <div className="card-hover glass mt-5 space-y-4 rounded-2xl p-5">
                    <div>
                      <span className="inline-block rounded-full border border-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/80">
                        Foundation
                      </span>
                      <p className="mt-2 text-sm font-medium text-white">{w.foundation}</p>
                    </div>
                    <div>
                      <span className="inline-block rounded-full border border-crimson/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-300">
                        Professional
                      </span>
                      <p className="mt-2 text-sm font-medium text-white">{w.professional}</p>
                    </div>
                    <div>
                      <span className="inline-block rounded-full border border-crimson/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-crimson">
                        Elite
                      </span>
                      <p className="mt-2 text-sm font-medium text-white">{w.elite}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Offline classroom details */}
        <div id="classroom" className="mt-24 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="reveal glass rounded-3xl p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">Offline Classroom Training</p>
            <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">On-site at Alpha Auron Academy</h3>
            <p className="mt-4 text-sm leading-relaxed text-mist sm:text-base">
              The January 2027 programme is delivered in person at our official training centre. Classroom sessions
              are instructor-led, with live chart demonstrations, guided demo trading and practical feedback.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Instructor-led theory and demonstrations",
                "Live chart reading and analysis",
                "Guided demo trading practice",
                "Assignments and weekly review",
                "Trainer feedback on your work",
                "Digital and printable study materials",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-mist">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" strokeWidth={2.4} />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl border border-crimson/20 bg-crimson/5 p-4 text-sm text-crimson-soft">
              Class days and timings: <strong>Schedule will be communicated during admission.</strong>
            </p>
          </div>

          <div className="reveal card-hover glass flex flex-col rounded-3xl p-7 sm:p-9">
            <Icon name="pin" className="h-8 w-8 text-crimson" />
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-mist">Official training centre</p>
            <p className="mt-3 font-display text-lg leading-relaxed text-white">{ADDRESS}</p>
            <div className="mt-auto flex flex-col gap-3 pt-8">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-crimson inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold uppercase tracking-wider"
              >
                <Icon name="pin" className="h-4 w-4" /> Get Directions
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer" className="btn-crimson inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm">
                  <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
                </a>
                <a href={TEL_HREF} className="btn-outline-white inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm" aria-label={`Call ${PHONE_DISPLAY}`}>
                  <Icon name="phone" className="h-4 w-4" /> Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

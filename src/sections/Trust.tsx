import { AmbientBackground } from "../components/Background";
import { Icon, type IconName } from "../components/Icon";
import { delay, SectionHeading } from "../components/ui";
import { PROCESS, WHY_CHOOSE } from "../data/content";
import { WHATSAPP_BASE } from "../lib/contact";

const WHY_ICONS: IconName[] = ["layers", "users", "chart", "shield", "target", "trophy", "globe", "award"];

export function WhyChoose() {
  return (
    <section id="why" className="relative overflow-hidden py-24 md:py-32">
      <AmbientBackground intensity={0.5} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Alpha Auron Academy"
          title={
            <>
              Built for <span className="crimson-text">disciplined, structured</span> trading education.
            </>
          }
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((w, i) => (
            <div key={w.title} className="reveal card-hover group glass rounded-2xl p-6" style={delay(i % 4)}>
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-crimson/10 text-crimson transition-all duration-500 group-hover:bg-crimson group-hover:text-ink">
                <Icon name={WHY_ICONS[i]} className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{w.text}</p>
            </div>
          ))}
        </div>

        {/* Testimonials: no reviews are invented. Verified student feedback is published only with consent. */}
        <div id="testimonials" className="mt-24">
          <SectionHeading
            eyebrow="Student Voices"
            title={
              <>
                Verified student feedback, <span className="crimson-text">published with consent</span>.
              </>
            }
            subtitle="We only share testimonials from students who have agreed to be quoted. Until then, this space stays honest and empty."
          />
          <div className="reveal mx-auto mt-12 max-w-3xl rounded-3xl border border-dashed border-crimson/35 bg-crimson/[0.03] p-8 text-center sm:p-12">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-crimson/40 text-crimson">
              <Icon name="users" className="h-6 w-6" />
            </span>
            <p className="mt-5 font-display text-xl font-semibold text-white">Reviews coming from our January community</p>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-mist">
              Want to ask current or past students about the training? Message our admissions team and we will connect you
              with them directly.
            </p>
            <a
              href={WHATSAPP_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm"
            >
              <Icon name="whatsapp" className="h-4 w-4" /> Ask Admissions on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AdmissionProcess() {
  return (
    <section id="process" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-charcoal/30 to-ink" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Admission Process"
          title={
            <>
              Four simple steps to <span className="crimson-text">your January seat</span>.
            </>
          }
          subtitle="Submitting an enquiry does not confirm your admission. Confirmation comes after registration in Step 04."
        />
        <div className="relative mt-16">
          <div className="absolute left-6 top-0 h-full w-px bg-white/10 lg:left-0 lg:right-0 lg:top-6 lg:h-px lg:w-full" aria-hidden="true">
            <div className="reveal-line h-full w-full origin-top bg-gradient-to-b from-crimson via-crimson-soft to-crimson lg:origin-left lg:bg-gradient-to-r" />
          </div>
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-6">
            {PROCESS.map((p, i) => (
              <li key={p.step} className="reveal relative pl-16 lg:pl-0 lg:pt-16" style={delay(i, 160)}>
                <span className="absolute left-0 top-0 grid h-12 w-12 place-items-center rounded-full border border-crimson/60 bg-ink font-display text-sm font-bold text-crimson shadow-[0_0_30px_-6px_rgba(225, 29, 46,0.8)] lg:left-0 lg:top-0">
                  {p.step}
                </span>
                <div className="card-hover glass rounded-2xl p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-crimson">Step {p.step}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="reveal mt-16 text-center">
          <a href="#apply" className="btn-crimson btn-crimson-pulse inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold uppercase tracking-wider">
            Start Step 01 – Apply Now
            <Icon name="arrow" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

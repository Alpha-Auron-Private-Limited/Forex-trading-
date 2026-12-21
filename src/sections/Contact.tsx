import { AmbientBackground } from "../components/Background";
import { Icon } from "../components/Icon";
import { delay, SectionHeading } from "../components/ui";
import {
  ADDRESS,
  EMAIL,
  MAILTO_HREF,
  MAPS_DIRECTIONS_URL,
  PHONE_DISPLAY,
  TEL_HREF,
  WEBSITE_URL,
  WHATSAPP_BASE,
} from "../lib/contact";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <AmbientBackground intensity={0.5} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Official Contact & Location"
          title={
            <>
              ALPHA AURON <span className="crimson-text">ACADEMY</span>
            </>
          }
          subtitle="Visit our official training centre or reach the admissions team directly. We are a division of Alpha Auron Private Limited."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Details */}
          <div className="reveal glass flex flex-col rounded-3xl p-7 sm:p-9">
            <div className="grid gap-7 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">Official Training Centre</p>
                <p className="mt-3 flex items-start gap-3 font-display text-lg leading-relaxed text-white">
                  <Icon name="pin" className="mt-1 h-5 w-5 shrink-0 text-crimson" />
                  {ADDRESS}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-mist">Email</p>
                <a href={MAILTO_HREF} className="mt-2 inline-flex items-center gap-2 text-white transition hover:text-crimson">
                  <Icon name="mail" className="h-4 w-4 text-crimson" /> {EMAIL}
                </a>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-mist">Phone</p>
                <a href={TEL_HREF} className="mt-2 inline-flex items-center gap-2 text-white transition hover:text-crimson">
                  <Icon name="phone" className="h-4 w-4 text-crimson" /> {PHONE_DISPLAY}
                </a>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-mist">Official website</p>
                <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-white transition hover:text-crimson">
                  <Icon name="globe" className="h-4 w-4 text-crimson" /> alphaauron.com
                  <Icon name="external" className="h-3.5 w-3.5 text-mist" />
                </a>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-mist">Admissions</p>
                <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-white transition hover:text-red-300">
                  <Icon name="whatsapp" className="h-4 w-4 text-red-400" /> WhatsApp {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className="mt-auto grid grid-cols-2 gap-3 pt-10 sm:grid-cols-4">
              <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn-crimson col-span-2 inline-flex items-center justify-center gap-2 rounded-full px-4 py-3.5 text-xs font-bold uppercase tracking-wider sm:col-span-4">
                <Icon name="pin" className="h-4 w-4" /> Get Directions
              </a>
              <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer" className="btn-crimson inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 text-xs">
                <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
              </a>
              <a href={TEL_HREF} className="btn-outline-white inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 text-xs">
                <Icon name="phone" className="h-4 w-4" /> Call Now
              </a>
              <a href={MAILTO_HREF} className="btn-outline-white col-span-2 inline-flex items-center justify-center gap-2 rounded-full px-3 py-3 text-xs sm:col-span-4">
                <Icon name="mail" className="h-4 w-4" /> Email Us
              </a>
            </div>
          </div>

          {/* Official Location panel linking to verified Google Maps link */}
          <a
            href={MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-charcoal p-7 transition-all duration-500 hover:border-crimson/50 sm:p-9"
            style={delay(1)}
            aria-label="Open Alpha Auron Academy office location in Google Maps"
          >
            <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(225,29,46,0.2),transparent_60%)]" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-crimson animate-pulse" />
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">Verified Office Location</p>
              </div>
              <p className="mt-3 font-display text-2xl font-bold text-white">Alpha Auron Private Limited</p>
              <p className="mt-1 text-sm font-medium text-crimson-soft">Official Training Centre & Office</p>
              <p className="mt-2 text-xs text-mist leading-relaxed">28-39/6, First Floor, Punganur, 28th Block, Kothaindlu, Madanapalli Road, Chittoor District, AP – 517247</p>
            </div>
            <div className="relative mx-auto my-6 grid h-24 w-24 place-items-center rounded-full border border-crimson/40 bg-crimson/10 transition-transform duration-700 group-hover:scale-110">
              <span className="absolute inset-0 animate-ping rounded-full border border-crimson/40" aria-hidden="true" />
              <Icon name="pin" className="h-10 w-10 text-crimson" />
            </div>
            <span className="relative inline-flex w-fit items-center gap-2 rounded-full border border-crimson/40 bg-crimson/10 px-5 py-3 text-sm font-semibold text-white transition-all duration-500 group-hover:bg-crimson group-hover:text-white">
              <Icon name="pin" className="h-4 w-4 text-crimson group-hover:text-white" />
              Get Directions on Google Maps <Icon name="external" className="h-4 w-4" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

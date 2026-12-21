import { AmbientBackground } from "../components/Background";
import { Icon } from "../components/Icon";
import { Logo } from "../components/Logo";
import { CountUp, delay, Disclaimer, SectionHeading } from "../components/ui";
import { FREE_CERTIFICATES, PAID_CERTIFICATES } from "../data/content";
import { formatINR, PRICES, TEL_HREF, WHATSAPP_BASE, PHONE_DISPLAY } from "../lib/contact";
import { cn } from "../utils/cn";

function CategoryLabel({ tag, title, sub }: { tag: string; title: string; sub: string }) {
  return (
    <div className="reveal mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">{tag}</p>
        <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">{title}</h3>
      </div>
      <p className="max-w-md text-sm text-mist">{sub}</p>
    </div>
  );
}

// Three visually distinct certificate previews
const CERT_THEMES = {
  foundation: {
    wrap: "bg-[linear-gradient(145deg,#1c1c1c_0%,#0d0d0d_55%,#1a1a1a_100%)] border-slate-300/50",
    frame: "border-slate-300/25",
    title: "text-slate-100",
    accent: "text-slate-300",
    label: "Foundation Trader",
    tag: "Level 01",
    foil: "from-slate-200 via-white to-slate-400",
  },
  professional: {
    wrap: "bg-[linear-gradient(145deg,#2a0608_0%,#080808_55%,#1a0708_100%)] border-crimson/60",
    frame: "border-crimson/35",
    title: "text-red-200",
    accent: "text-red-300",
    label: "Professional Trader",
    tag: "Level 02",
    foil: "from-red-300 via-red-100 to-red-500",
  },
  elite: {
    wrap: "bg-[radial-gradient(circle_at_top,#2a0708_0%,#080808_60%)] border-crimson/70",
    frame: "border-crimson/40",
    title: "crimson-text",
    accent: "text-crimson",
    label: "Elite Trader",
    tag: "Level 03",
    foil: "from-crimson-soft via-crimson to-[#7f1d1d]",
  },
} as const;

function CertificatePreview({ kind, index }: { kind: keyof typeof CERT_THEMES; index: number }) {
  const t = CERT_THEMES[kind];
  return (
    <div className="reveal-scale card-hover group" style={delay(index, 160)}>
      <div
        className={cn(
          "certificate-preview relative aspect-[1.414/1] w-full overflow-hidden rounded-2xl border-2 p-4 shadow-2xl shadow-black/70 sm:p-6",
          t.wrap,
        )}
      >
        <div className={cn("absolute inset-3 rounded-xl border sm:inset-4", t.frame)} />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" aria-hidden="true">
          <div className="scan-bar" />
        </div>
        <div className="relative flex h-full flex-col justify-between text-center">
          <div className="flex items-start justify-between">
            <Logo variant="mark" className="h-9 sm:h-11" />
            <span className={cn("rounded-full border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest sm:text-[10px]", t.frame, t.accent)}>
              {t.tag}
            </span>
          </div>
          <div>
            <p className={cn("text-[9px] uppercase tracking-[0.35em] sm:text-[11px]", t.accent)}>Certificate of Completion</p>
            <p className={cn("mt-1 font-display text-lg font-extrabold uppercase sm:text-2xl", t.title)}>{t.label}</p>
            <p className="mt-1 text-[9px] text-mist sm:text-[11px]">Forex Trading & Analysis · Alpha Auron Academy</p>
          </div>
          <div className="flex items-end justify-between text-left">
            <div>
              <p className="text-[8px] uppercase tracking-wider text-mist sm:text-[10px]">Unique verification ID</p>
              <p className="text-[9px] text-white/70 sm:text-[11px]">Assigned on issue</p>
            </div>
            <div
              className={cn("grid h-9 w-9 place-items-center rounded-md border border-dashed text-[7px] font-bold uppercase text-mist sm:h-12 sm:w-12 sm:text-[8px]", t.frame)}
              aria-label="QR verification code"
            >
              QR
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className={cn("font-display text-lg font-semibold", t.title === "crimson-text" ? "crimson-text" : "text-white")}>
          {t.label} Certificate
        </p>
        <span className={cn("bg-gradient-to-r bg-clip-text text-xs font-bold uppercase tracking-wider text-transparent", t.foil)}>
          Separate credential
        </span>
      </div>
    </div>
  );
}

export function Certificates() {
  return (
    <section id="certificates" className="relative overflow-hidden py-24 md:py-32">
      <AmbientBackground intensity={0.55} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certificate Programme"
          title={
            <>
              Recognition for your <span className="crimson-text">participation and achievement</span>.
            </>
          }
          subtitle="Three categories of Academy-issued certificates. Each has its own conditions. None are awarded automatically."
        />

        {/* Category A */}
        <div className="mt-20">
          <CategoryLabel
            tag="Category A · Eight free certificates"
            title="Eight Free Certificates"
            sub="All eight are free, with no additional fee."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FREE_CERTIFICATES.map((c, i) => (
              <div key={c.title} className="reveal card-hover glass relative flex flex-col rounded-2xl p-5" style={delay(i % 4)}>
                <span className="absolute right-4 top-4 rounded-full bg-crimson/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-300">
                  Free
                </span>
                <Icon name="award" className="h-7 w-7 text-crimson" />
                <p className="mt-4 font-display text-base font-semibold leading-snug text-white">{c.title}</p>
                <p className="mt-2 text-sm text-mist">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="reveal mt-6 grid gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-sm text-mist md:grid-cols-3">
            <p className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" /> Issued only when the relevant activity is completed.</p>
            <p className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" /> Digital certificates with unique IDs and QR verification.</p>
            <p className="flex gap-2"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" /> Participation certificates do not guarantee course proficiency or trading results.</p>
          </div>
        </div>

        {/* Category B */}
        <div className="mt-24">
          <CategoryLabel
            tag="Category B · Seven paid assessment certificates"
            title="Paid Assessment Certificates"
            sub="Each certificate requires the relevant assessment, completion criteria and a passing result."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PAID_CERTIFICATES.map((c, i) => (
              <div key={c.title} className="reveal card-hover glass flex flex-col justify-between rounded-2xl p-5" style={delay(i % 4)}>
                <Icon name="trophy" className="h-7 w-7 text-crimson" />
                <p className="mt-4 font-display text-base font-semibold leading-snug text-white">{c.title}</p>
                <p className="mt-4 font-display text-2xl font-bold text-crimson">{formatINR(c.price)}</p>
              </div>
            ))}
            <div className="reveal animated-border flex flex-col justify-center rounded-2xl p-5 sm:col-span-2 lg:col-span-1">
              <div className="site-deep flex h-full flex-col justify-center rounded-2xl p-5 text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-mist">Total individual value per package</p>
                <p className="mt-2 font-display text-4xl font-extrabold text-white">{formatINR(PRICES.certPerPackage)}</p>
                <p className="mt-2 text-xs text-mist">Individual certificate pricing, before the January combo.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Category C */}
        <div className="mt-24">
          <CategoryLabel
            tag="Category C · Three separate package certificates"
            title="Package Certificates"
            sub="Three separate credentials, each with its own title and unique verification ID. Issued subject to package completion and assessment requirements."
          />
          <div className="grid gap-10 md:grid-cols-3 md:gap-6">
            <CertificatePreview kind="foundation" index={0} />
            <CertificatePreview kind="professional" index={1} />
            <CertificatePreview kind="elite" index={2} />
          </div>
          <p className="reveal mt-10 text-center text-xs text-mist">
            Preview designs are illustrative. Certificates are privately issued Alpha Auron Academy credentials and do not
            represent government accreditation or regulatory trading licences.
          </p>
        </div>

        <div className="mt-16">
          <Disclaimer />
        </div>
      </div>
    </section>
  );
}

export function ComboOffer() {
  return (
    <section id="combo" className="relative overflow-hidden py-24 md:py-32">
      <AmbientBackground candles intensity={0.7} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="January Certificate Combo"
          title={
            <>
              Seven certificates per package. <span className="crimson-text">One combo price.</span>
            </>
          }
        />

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="reveal-scale animated-border">
            <div className="crimson-glow flex h-full flex-col rounded-3xl p-7 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">Special January combo</p>
              <div className="mt-5 flex flex-wrap items-end gap-3">
                <span className="font-display text-6xl font-extrabold leading-none text-white price-glow sm:text-7xl">
                  ₹<CountUp to={3999} duration={2000} />
                </span>
                <span className="pb-2 font-display text-xl font-bold text-crimson">ONLY</span>
              </div>
              <p className="mt-3 text-sm text-mist">
                Certificate combo price, <strong className="text-white">in addition to</strong> the ₹4,999 training fee.
              </p>
              <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-sm text-mist">
                  Total individual value of the seven assessment certificates across all three packages
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-white line-through decoration-crimson/50">
                  {formatINR(PRICES.certAllPackages)}
                </p>
              </div>

              <ul className="mt-7 space-y-3 text-sm text-mist">
                <li className="flex gap-3"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" /> Seven Foundation assessment certificate categories</li>
                <li className="flex gap-3"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" /> Seven Professional assessment certificate categories</li>
                <li className="flex gap-3"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" /> Seven Elite assessment certificate categories</li>
                <li className="flex gap-3"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" /> Three separate package certificates</li>
                <li className="flex gap-3"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" /> Eight free participation certificates</li>
              </ul>
            </div>
          </div>

          <div className="reveal glass flex flex-col rounded-3xl p-7 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">The certificate count</p>
            <p className="mt-4 font-display text-6xl font-extrabold text-white">
              <CountUp to={PRICES.certComboMaxCount} />
            </p>
            <p className="mt-2 font-display text-lg font-semibold text-crimson-soft">Maximum certificate collection</p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { v: 21, l: "Assessment-based" },
                { v: 3, l: "Package certificates" },
                { v: 8, l: "Free participation" },
              ].map((x) => (
                <div key={x.l} className="rounded-2xl border border-white/10 bg-ink/60 p-4 text-center">
                  <p className="font-display text-3xl font-bold text-white">{x.v}</p>
                  <p className="mt-1 text-[11px] uppercase leading-snug tracking-wider text-mist">{x.l}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 space-y-3 text-sm leading-relaxed text-mist">
              <p>
                Students receive access to all three packages' seven assessment certificate categories under one combo
                price.
              </p>
              <p className="rounded-xl border border-crimson/25 bg-crimson/5 p-4 text-crimson-soft">
                <strong>Important:</strong> Students must meet applicable participation, course completion and
                examination requirements. Certificates are not awarded automatically, and the combo does not guarantee
                any certificate.
              </p>
            </div>
          </div>
        </div>

        <PricingCards />
      </div>
    </section>
  );
}

function PricingCards() {
  return (
    <div id="pricing" className="mt-24 scroll-mt-24">
      <div className="reveal text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">January Admission Pricing</p>
        <h3 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">Choose your admission</h3>
      </div>

      <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-2">
        {/* Card 01 */}
        <div className="reveal card-hover glass flex flex-col rounded-3xl p-7 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-mist">Card 01 · Training Package</p>
          <h4 className="mt-3 font-display text-2xl font-bold text-white">All Three Training Packages</h4>
          <p className="mt-2 text-sm text-mist">
            Regular combined value: <span className="line-through">₹29,997</span>
          </p>
          <div className="mt-6 flex items-end gap-3">
            <span className="font-display text-6xl font-extrabold leading-none text-white">₹4,999</span>
            <span className="pb-2 font-display font-bold text-crimson">ONLY</span>
          </div>
          <p className="mt-2 text-xs uppercase tracking-wider text-mist">January price</p>
          <ul className="mt-7 grid gap-3 text-sm text-mist sm:grid-cols-2">
            {[
              "Foundation Trader",
              "Professional Trader",
              "Elite Trader",
              "All 12 modules",
              "Full listed curriculum",
              "36 hours of offline classroom training",
              "Practical exercises",
              "Demo trading practice",
              "Trainer guidance",
              "Eight free participation certificates, subject to eligibility",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" strokeWidth={2.4} />
                {t}
              </li>
            ))}
          </ul>
          <a href="#apply" data-package="training" className="btn-crimson mt-auto inline-flex items-center justify-center rounded-full px-6 py-4 text-sm font-bold uppercase tracking-wider">
            Apply for Training – ₹4,999
          </a>
        </div>

        {/* Card 02 */}
        <div className="reveal card-hover animated-border flex flex-col">
          <div className="crimson-glow flex h-full flex-col rounded-3xl p-7 sm:p-9">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">Card 02 · Complete Combo</p>
              <span className="rounded-full bg-crimson/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-300">
                Best value
              </span>
            </div>
            <h4 className="mt-3 font-display text-2xl font-bold text-white">Complete Training + Certificate Combo</h4>
            <div className="mt-6 space-y-2 rounded-2xl border border-white/10 bg-ink/60 p-5 text-sm">
              <div className="flex justify-between text-mist">
                <span>Training fee</span>
                <span className="font-semibold text-white">₹4,999</span>
              </div>
              <div className="flex justify-between text-mist">
                <span>Certificate combo</span>
                <span className="font-semibold text-white">₹3,999</span>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-bold uppercase tracking-wider text-crimson">Total</span>
                <span className="font-display text-3xl font-extrabold text-white">₹8,998 ONLY</span>
              </div>
            </div>
            <ul className="mt-7 grid gap-3 text-sm text-mist sm:grid-cols-2">
              {[
                "All three training packages",
                "All 12 modules",
                "All listed curriculum topics",
                "36 classroom training hours",
                "Eight free certificates",
                "All 21 assessment certificate opportunities",
                "Three separate package certificates",
                "Complete 29-certificate collection opportunity, subject to assessment and participation requirements",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" strokeWidth={2.4} />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-mist">
              Regular individual value of the seven assessment certificates across all three packages: ₹14,076. January
              combo price: ₹3,999. ₹3,999 is the additional certificate combo price, not the training fee.
            </p>
            <a href="#apply" data-package="combo" className="btn-crimson btn-crimson-pulse mt-auto inline-flex items-center justify-center rounded-full px-6 py-4 text-sm font-bold uppercase tracking-wider">
              Apply for Complete Combo – ₹8,998
            </a>
          </div>
        </div>
      </div>

      <p className="reveal mt-8 text-center text-sm text-mist">
        Prefer to talk first?{" "}
        <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer" className="font-semibold text-red-300 underline-offset-4 hover:underline">
          WhatsApp admissions
        </a>{" "}
        or{" "}
        <a href={TEL_HREF} className="font-semibold text-crimson underline-offset-4 hover:underline">
          call {PHONE_DISPLAY}
        </a>
        .
      </p>
    </div>
  );
}



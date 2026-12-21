import { AmbientBackground } from "../components/Background";
import { Icon } from "../components/Icon";
import { delay, SectionHeading } from "../components/ui";
import { PACKAGES, type Pkg } from "../data/content";
import { formatINR, WHATSAPP_BASE } from "../lib/contact";
import { cn } from "../utils/cn";

const ACCENT: Record<Pkg["id"], { badge: string; text: string; ring: string }> = {
  foundation: { badge: "border-white/20 text-white/80", text: "text-white", ring: "" },
  professional: { badge: "border-crimson/40 text-red-300", text: "text-red-300", ring: "crimson-border" },
  elite: { badge: "border-crimson/50 text-crimson", text: "crimson-text", ring: "" },
};

function PackageCard({ pkg, index }: { pkg: Pkg; index: number }) {
  const accent = ACCENT[pkg.id];
  const isElite = pkg.id === "elite";
  const isPro = pkg.id === "professional";

  const inner = (
    <div className={cn("relative flex h-full flex-col rounded-3xl p-7 sm:p-8", isElite ? "site-deep" : "glass")}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-mist">{pkg.number}</p>
          <h3 className={cn("mt-2 font-display text-3xl font-bold", isElite ? "crimson-text" : "text-white")}>
            {pkg.name}
          </h3>
          <p className={cn("mt-1 text-sm font-medium", accent.text)}>{pkg.level}</p>
        </div>
        <span className={cn("shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold", accent.badge)}>
          {pkg.moduleRange}
        </span>
      </div>

      <div className="mt-7 border-y border-white/10 py-6">
        <p className="text-xs uppercase tracking-wider text-mist">Regular price</p>
        <p className="mt-1 font-display text-4xl font-extrabold text-white">{formatINR(pkg.price)}</p>
        <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-crimson/30 bg-crimson/10 px-3 py-1.5 text-xs font-semibold text-crimson-soft">
          <Icon name="spark" className="h-3.5 w-3.5" />
          Included in January offer for ₹4,999 (all three packages)
        </p>
      </div>

      <div className="mt-6">
        <p className="text-xs font-bold uppercase tracking-wider text-crimson">Core focus</p>
        <p className="mt-2 text-sm leading-relaxed text-white/90">{pkg.core}</p>
        <p className="mt-3 text-sm italic leading-relaxed text-mist">{pkg.ideal}</p>
      </div>

      <div className="mt-6">
        <p className="text-xs font-bold uppercase tracking-wider text-crimson">Curriculum highlights</p>
        <ul className="mt-3 space-y-2.5">
          {pkg.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-sm text-mist">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" strokeWidth={2.4} />
              {h}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <p className="text-xs font-bold uppercase tracking-wider text-crimson">Package benefits</p>
        <ul className="mt-3 space-y-2.5">
          {pkg.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-sm text-mist">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-8">
        <p className="mb-4 text-xs text-mist">{pkg.includes}</p>
        <a
          href="#curriculum"
          className={cn(
            "group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition",
            isElite ? "btn-crimson" : "btn-ghost",
          )}
        >
          Explore Curriculum
          <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );

  return (
    <article
      className={cn("reveal card-hover relative h-full", isPro && "lg:-translate-y-4")}
      style={delay(index, 140)}
      aria-labelledby={`pkg-${pkg.id}`}
    >
      {isElite && (
        <div className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-gradient-to-r from-crimson-soft to-crimson px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-ink shadow-lg shadow-crimson/30">
          Full Pathway
        </div>
      )}
      {accent.ring ? <div className={cn("animated-border h-full", accent.ring)}>{inner}</div> : isElite ? (
        <div className="animated-border h-full">{inner}</div>
      ) : (
        inner
      )}
    </article>
  );
}

export function Packages() {
  return (
    <section id="packages" className="relative overflow-hidden py-24 md:py-32">
      <AmbientBackground intensity={0.6} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Three Training Packages"
          title={
            <>
              Choose your level. <span className="crimson-text">Or access all three.</span>
            </>
          }
          subtitle="Each package builds on the one before it. Under the January 2027 offer, all three packages are included for one special price."
        />

        {/* January offer banner */}
        <div className="reveal mx-auto mt-12 flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl border border-crimson/40 bg-gradient-to-r from-crimson/15 via-crimson/5 to-crimson/15 p-5 text-center shadow-[0_0_50px_-15px_rgba(225, 29, 46,0.5)] sm:flex-row sm:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">January 2027 offer</p>
            <p className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
              All three packages together for <span className="crimson-text">₹4,999</span>
            </p>
          </div>
          <p className="text-sm text-mist">
            Foundation + Professional + Elite, regular value <span className="line-through">₹29,997</span>
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {PACKAGES.map((p, i) => (
            <PackageCard key={p.id} pkg={p} index={i} />
          ))}
        </div>

        <div className="reveal mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-mist">Ready to start with the complete pathway?</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href="#apply" className="btn-crimson btn-crimson-pulse rounded-full px-7 py-4 text-sm font-bold uppercase tracking-wider">
              Apply for Training – ₹4,999
            </a>
            <a
              href={WHATSAPP_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-crimson inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm"
            >
              <Icon name="whatsapp" className="h-5 w-5" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

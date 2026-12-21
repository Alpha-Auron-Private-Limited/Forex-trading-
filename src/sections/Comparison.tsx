import { AmbientBackground } from "../components/Background";
import { Icon } from "../components/Icon";
import { delay, SectionHeading } from "../components/ui";
import { COMPARISON_HEADERS, COMPARISON_ROWS } from "../data/content";
import { formatINR, PRICES, WHATSAPP_BASE } from "../lib/contact";
import { cn } from "../utils/cn";

function Cell({ value, highlight }: { value: string; highlight?: boolean }) {
  if (value === "Included") {
    return (
      <span className={cn("inline-flex items-center justify-center gap-1.5 text-sm font-medium", highlight ? "text-red-300" : "text-red-400")}>
        <span className="grid h-6 w-6 place-items-center rounded-full bg-crimson/15">
          <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.6} />
        </span>
        <span className="sr-only sm:not-sr-only">Included</span>
      </span>
    );
  }
  if (value === "Not included") {
    return (
      <span className="inline-flex items-center justify-center gap-1.5 text-sm text-mist/70">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-white/5">
          <Icon name="x" className="h-3.5 w-3.5" />
        </span>
        <span className="sr-only sm:not-sr-only">Not included</span>
      </span>
    );
  }
  return <span className={cn("text-sm font-medium", highlight ? "text-crimson-soft" : "text-white/90")}>{value}</span>;
}

export function Comparison() {
  const prices = [PRICES.foundation, PRICES.professional, PRICES.elite];
  return (
    <section id="comparison" className="relative overflow-hidden py-24 md:py-32">
      <AmbientBackground intensity={0.5} />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Package Comparison"
          title={
            <>
              Compare every <span className="crimson-text">level side by side</span>.
            </>
          }
          subtitle="Scroll sideways on small screens to view all three packages."
        />

        <div className="reveal mt-14 overflow-x-auto rounded-3xl border border-white/10 bg-charcoal/50 shadow-2xl shadow-black/50 [scrollbar-width:thin]">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">Comparison of Foundation, Professional and Elite Trader packages</caption>
            <thead>
              <tr className="border-b border-white/10">
                <th scope="col" className="sticky left-0 z-10 w-[28%] bg-charcoal px-5 py-6 text-xs font-bold uppercase tracking-[0.2em] text-mist">
                  Feature
                </th>
                {COMPARISON_HEADERS.map((h, i) => (
                  <th key={h} scope="col" className="px-4 py-6 text-center">
                    <span className={cn("block font-display text-base font-bold", i === 2 ? "crimson-text" : "text-white")}>{h}</span>
                    <span className="mt-1 block text-xs font-normal text-mist">Regular {formatINR(prices[i])}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, r) => (
                <tr
                  key={row.feature}
                  className={cn("reveal border-b border-white/5 transition-colors hover:bg-white/[0.03]", r % 2 === 1 && "bg-white/[0.015]")}
                  style={delay(Math.min(r, 6), 30)}
                >
                  <th scope="row" className="sticky left-0 z-10 bg-charcoal px-5 py-4 text-sm font-medium text-white">
                    {row.feature}
                  </th>
                  {row.values.map((v, i) => (
                    <td key={i} className="px-4 py-4 text-center">
                      <Cell value={v} highlight={i === 2} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Separate January offer */}
        <div className="reveal animated-border mt-12">
          <div className="crimson-glow flex flex-col items-center justify-between gap-6 rounded-3xl p-7 text-center sm:flex-row sm:p-9 sm:text-left">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">January 2027 offer</p>
              <p className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">ALL THREE PACKAGES – <span className="crimson-text">₹4,999</span></p>
              <p className="mt-2 text-sm text-mist">Foundation Trader + Professional Trader + Elite Trader, in one batch.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="#apply" className="btn-crimson btn-crimson-pulse inline-flex items-center justify-center rounded-full px-6 py-4 text-sm font-bold uppercase tracking-wider">
                Secure Your Admission
              </a>
              <a href={WHATSAPP_BASE} target="_blank" rel="noopener noreferrer" className="btn-crimson inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm">
                <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

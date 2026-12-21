import { useState } from "react";
import { AmbientBackground } from "../components/Background";
import { Icon } from "../components/Icon";
import { delay, SectionHeading } from "../components/ui";
import { LEVEL_NAMES, MODULES, type Module } from "../data/content";
import { WHATSAPP_BASE } from "../lib/contact";
import { cn } from "../utils/cn";

const LEVEL_TAG: Record<Module["level"], string> = {
  1: "text-white/80 border-white/20",
  2: "text-red-300 border-crimson/40",
  3: "text-crimson border-crimson/50",
};

function ModuleItem({ mod, open, onToggle }: { mod: Module; open: boolean; onToggle: () => void }) {
  const panelId = `module-panel-${mod.no}`;
  const btnId = `module-btn-${mod.no}`;
  return (
    <div
      className={cn(
        "rounded-2xl border transition-colors duration-500",
        open ? "border-crimson/40 bg-charcoal/90 shadow-[0_0_40px_-15px_rgba(225, 29, 46,0.45)]" : "border-white/10 bg-charcoal/50 hover:border-crimson/25",
      )}
    >
      <h4>
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-7"
        >
          <span
            className={cn(
              "grid h-12 w-12 shrink-0 place-items-center rounded-xl font-display text-lg font-bold transition-all duration-500",
              open ? "bg-crimson text-ink" : "bg-white/5 text-crimson",
            )}
          >
            {mod.no}
          </span>
          <span className="min-w-0 flex-1">
            <span className={cn("mb-1 inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider", LEVEL_TAG[mod.level])}>
              Level 0{mod.level}
            </span>
            <span className="block font-display text-base font-semibold leading-snug text-white sm:text-lg">
              MODULE {mod.no} – {mod.title}
            </span>
          </span>
          <span
            className={cn(
              "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 transition-transform duration-500",
              open && "rotate-180 border-crimson/50 text-crimson",
            )}
          >
            <Icon name="chevron" className="h-4 w-4" />
          </span>
        </button>
      </h4>

      <div id={panelId} role="region" aria-labelledby={btnId} className={cn("accordion-grid", open && "is-open")}>
        <div>
          <div className="border-t border-white/10 px-5 pb-7 pt-6 sm:px-7">
            <p className="text-sm leading-relaxed text-mist sm:text-base">
              <span className="font-semibold text-white">Description: </span>
              {mod.description}
            </p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-crimson">Topics</p>
            <ul className="mt-4 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {mod.topics.map((t, i) => (
                <li
                  key={t}
                  className={cn("flex items-start gap-3 text-sm text-mist transition-all duration-500", open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}
                  style={{ transitionDelay: open ? `${80 + i * 35}ms` : "0ms" }}
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Curriculum() {
  const [openNo, setOpenNo] = useState<string | null>("01");
  const levels: (1 | 2 | 3)[] = [1, 2, 3];

  return (
    <section id="curriculum" className="relative overflow-hidden py-24 md:py-32">
      <AmbientBackground intensity={0.6} />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Complete 12-Module Curriculum"
          title={
            <>
              Twelve modules. <span className="crimson-text">Every topic, in full.</span>
            </>
          }
          subtitle="Expand any module to see its description and every topic covered. Modules 01–04 form the Foundation Trader package, 05–08 the Professional Trader package and 09–12 the Elite Trader package."
        />

        <div className="mt-14 space-y-14">
          {levels.map((lvl) => (
            <div key={lvl}>
              <div className="reveal mb-6 flex items-center gap-4">
                <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-crimson">
                  {LEVEL_NAMES[lvl]}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-crimson/40 to-transparent" />
              </div>
              <div className="space-y-4">
                {MODULES.filter((m) => m.level === lvl).map((m, i) => (
                  <div key={m.no} className="reveal" style={delay(i, 70)}>
                    <ModuleItem
                      mod={m}
                      open={openNo === m.no}
                      onToggle={() => setOpenNo((cur) => (cur === m.no ? null : m.no))}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA after curriculum */}
        <div className="reveal animated-border mt-16">
          <div className="flex flex-col items-center gap-6 rounded-3xl p-8 text-center sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">January 2027 offer</p>
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
              All 12 modules, all three levels, <span className="crimson-text">₹4,999</span>
            </h3>
            <p className="max-w-2xl text-sm text-mist sm:text-base">
              Secure your place in the January 2027 batch (1–28 January 2027) and get the complete curriculum with 36 hours
              of offline classroom training.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="#apply" className="btn-crimson btn-crimson-pulse rounded-full px-7 py-4 text-sm font-bold uppercase tracking-wider">
                Secure Your January Admission
              </a>
              <a
                href={WHATSAPP_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-crimson inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm"
              >
                <Icon name="whatsapp" className="h-5 w-5" /> Get Details on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
